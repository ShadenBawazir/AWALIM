import { Language, StoryPace, VoiceRole } from '../types/game';

export type VoiceStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'ended';

export interface VoiceCallbacks {
  onStatusChange: (status: VoiceStatus) => void;
  onProgress: (ratio: number) => void;
}

const audioCache = new Map<string, string>();

class VoiceController {
  private currentAudio: HTMLAudioElement | null = null;
  private rafId = 0;
  private status: VoiceStatus = 'idle';
  private callbacks: VoiceCallbacks | null = null;
  private activeToken = 0;
  private currentPace: StoryPace = 1;
  private lastRequest: { text: string; role: VoiceRole; language: Language; pace: StoryPace } | null = null;
  private speechFallbackTimer = 0;
  private speechStartMs = 0;
  private speechEstDurationMs = 3000;
  private speechPausedElapsedMs = 0;

  setCallbacks(cb: VoiceCallbacks | null) {
    this.callbacks = cb;
  }

  private emitStatus(s: VoiceStatus) {
    this.status = s;
    this.callbacks?.onStatusChange(s);
  }

  private emitProgress(r: number) {
    this.callbacks?.onProgress(Math.max(0, Math.min(1, r)));
  }

  stop() {
    this.activeToken++;
    cancelAnimationFrame(this.rafId);
    clearInterval(this.speechFallbackTimer);

    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.src = '';
      this.currentAudio = null;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    this.emitProgress(0);
    this.emitStatus('idle');
  }

  async play(params: {
    text: string;
    role: VoiceRole;
    language: Language;
    pace: StoryPace;
    enabled: boolean;
  }) {
    this.stop();
    this.lastRequest = {
      text: params.text,
      role: params.role,
      language: params.language,
      pace: params.pace,
    };
    this.currentPace = params.pace;

    if (!params.enabled) {
      this.emitProgress(1);
      this.emitStatus('ended');
      return;
    }

    const token = this.activeToken;
    const cacheKey = `${params.language}::${params.role}::${params.text}`;

    // Check client cache first
    const cachedDataUrl = audioCache.get(cacheKey);
    if (cachedDataUrl) {
      this.playWavAudio(cachedDataUrl, params.pace, token);
      return;
    }

    this.emitStatus('loading');

    try {
      const resp = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: params.text,
          role: params.role,
          language: params.language,
        }),
      });

      if (token !== this.activeToken) return;

      if (resp.ok) {
        const data = (await resp.json()) as { mode: 'wav' | 'browser-fallback'; audioBase64?: string };
        if (data.mode === 'wav' && data.audioBase64) {
          const url = `data:audio/wav;base64,${data.audioBase64}`;
          audioCache.set(cacheKey, url);
          this.playWavAudio(url, params.pace, token);
          return;
        }
      }
    } catch {
      // Fall back smoothly to Web Speech API character voice
    }

    if (token !== this.activeToken) return;
    this.playWebSpeech(params.text, params.role, params.language, params.pace, token);
  }

  private playWavAudio(dataUrl: string, pace: StoryPace, token: number) {
    if (token !== this.activeToken) return;
    const audio = new Audio(dataUrl);
    audio.playbackRate = pace;
    this.currentAudio = audio;

    const tickProgress = () => {
      if (token !== this.activeToken || !this.currentAudio) return;
      if (this.status === 'playing' && audio.duration > 0) {
        this.emitProgress(audio.currentTime / audio.duration);
      }
      if (this.status === 'playing') {
        this.rafId = requestAnimationFrame(tickProgress);
      }
    };

    audio.onplay = () => {
      if (token !== this.activeToken) return;
      this.emitStatus('playing');
      this.rafId = requestAnimationFrame(tickProgress);
    };

    audio.onended = () => {
      if (token !== this.activeToken) return;
      cancelAnimationFrame(this.rafId);
      this.emitProgress(1);
      this.emitStatus('ended');
    };

    audio.onerror = () => {
      if (token !== this.activeToken || !this.lastRequest) return;
      this.playWebSpeech(
        this.lastRequest.text,
        this.lastRequest.role,
        this.lastRequest.language,
        pace,
        token
      );
    };

    audio.play().catch(() => {
      if (token !== this.activeToken || !this.lastRequest) return;
      this.playWebSpeech(
        this.lastRequest.text,
        this.lastRequest.role,
        this.lastRequest.language,
        pace,
        token
      );
    });
  }

  private playWebSpeech(
    text: string,
    role: VoiceRole,
    language: Language,
    pace: StoryPace,
    token: number
  ) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      // Graceful timed subtitle sweep if speechSynthesis is unavailable
      this.startTimedSubtitleFallback(text, pace, token);
      return;
    }

    const synth = window.speechSynthesis;
    synth.cancel();

    const cleanText = text.replace(/[«»“”"]/g, '');
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = language === 'ar' ? 'ar-SA' : 'en-US';

    // Select best available matching voice per character
    const voices = synth.getVoices();
    const langPrefix = language === 'ar' ? 'ar' : 'en';
    const matchingVoices = voices.filter((v) => v.lang.toLowerCase().startsWith(langPrefix));

    if (matchingVoices.length > 0) {
      const femaleHint = /samantha|victoria|karen|zira|aria|jenny|female|woman|laila|salma|hoda|maryam/i;
      const maleHint = /daniel|alex|david|guy|mark|male|man|tariq|maged|naayf/i;
      if (role === 'alma' || role === 'girl_npc' || role === 'elder') {
        utter.voice =
          matchingVoices.find((v) => femaleHint.test(v.name)) ?? matchingVoices[0];
      } else if (role === 'yasser' || role === 'boy_npc') {
        utter.voice =
          matchingVoices.find((v) => maleHint.test(v.name)) ??
          matchingVoices[matchingVoices.length > 1 ? 1 : 0];
      } else {
        utter.voice = matchingVoices[0];
      }
    }

    // Distinct vocal character pitch & rate
    const profileMap: Record<VoiceRole, { pitch: number; rateMult: number }> = {
      narrator: { pitch: 0.94, rateMult: 0.94 },
      alma: { pitch: 1.28, rateMult: 1.02 },
      yasser: { pitch: 1.1, rateMult: 1.04 },
      girl_npc: { pitch: 1.34, rateMult: 1.0 },
      boy_npc: { pitch: 1.14, rateMult: 1.03 },
      elder: { pitch: 0.88, rateMult: 0.9 },
    };
    const prof = profileMap[role];
    utter.pitch = prof.pitch;
    utter.rate = Math.max(0.7, Math.min(1.5, pace * prof.rateMult));

    const wordsCount = Math.max(1, cleanText.split(/\s+/).length);
    this.speechEstDurationMs = Math.max(1800, (wordsCount / (2.5 * utter.rate)) * 1000);
    this.speechStartMs = performance.now();
    this.speechPausedElapsedMs = 0;

    let sawBoundary = false;

    utter.onstart = () => {
      if (token !== this.activeToken) return;
      this.speechStartMs = performance.now();
      this.emitStatus('playing');
      clearInterval(this.speechFallbackTimer);
      this.speechFallbackTimer = window.setInterval(() => {
        if (token !== this.activeToken || this.status !== 'playing') return;
        if (!sawBoundary) {
          const elapsed = performance.now() - this.speechStartMs;
          this.emitProgress(Math.min(0.95, elapsed / this.speechEstDurationMs));
        }
      }, 60);
    };

    utter.onboundary = (ev) => {
      if (token !== this.activeToken) return;
      sawBoundary = true;
      if (cleanText.length > 0) {
        this.emitProgress(Math.min(0.98, (ev.charIndex + (ev.charLength || 4)) / cleanText.length));
      }
    };

    utter.onend = () => {
      if (token !== this.activeToken) return;
      clearInterval(this.speechFallbackTimer);
      this.emitProgress(1);
      this.emitStatus('ended');
    };

    utter.onerror = () => {
      if (token !== this.activeToken) return;
      clearInterval(this.speechFallbackTimer);
      this.startTimedSubtitleFallback(text, pace, token);
    };

    synth.speak(utter);
  }

  private startTimedSubtitleFallback(text: string, pace: StoryPace, token: number) {
    const words = Math.max(2, text.split(/\s+/).length);
    const totalMs = (words / (2.4 * pace)) * 1000;
    this.speechStartMs = performance.now();
    this.speechEstDurationMs = totalMs;
    this.emitStatus('playing');

    clearInterval(this.speechFallbackTimer);
    this.speechFallbackTimer = window.setInterval(() => {
      if (token !== this.activeToken) {
        clearInterval(this.speechFallbackTimer);
        return;
      }
      if (this.status !== 'playing') return;
      const elapsed = performance.now() - this.speechStartMs;
      const ratio = elapsed / totalMs;
      if (ratio >= 1) {
        clearInterval(this.speechFallbackTimer);
        this.emitProgress(1);
        this.emitStatus('ended');
      } else {
        this.emitProgress(ratio);
      }
    }, 50);
  }

  pause() {
    if (this.status !== 'playing') return;
    if (this.currentAudio) {
      this.currentAudio.pause();
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.pause();
    }
    this.speechPausedElapsedMs = performance.now() - this.speechStartMs;
    this.emitStatus('paused');
  }

  resume() {
    if (this.status !== 'paused') return;
    if (this.currentAudio) {
      this.currentAudio.play().catch(() => {});
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.resume();
    }
    this.speechStartMs = performance.now() - this.speechPausedElapsedMs;
    this.emitStatus('playing');
  }

  replay(enabled: boolean) {
    if (!this.lastRequest) return;
    this.play({ ...this.lastRequest, pace: this.currentPace, enabled });
  }

  setPace(pace: StoryPace) {
    this.currentPace = pace;
    if (this.currentAudio) {
      this.currentAudio.playbackRate = pace;
    }
  }

  skip() {
    this.stop();
    this.emitProgress(1);
    this.emitStatus('ended');
  }
}

export const voicePlayer = new VoiceController();
