let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, duration: number, delay = 0, type: OscillatorType = 'sine', volume = 0.08) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.03);
}

export const soundFx = {
  click(enabled: boolean) {
    if (!enabled) return;
    playTone(587.33, 0.14, 0, 'sine', 0.06); // D5
    playTone(880, 0.16, 0.04, 'triangle', 0.04); // A5
  },
  selectHero(enabled: boolean) {
    if (!enabled) return;
    playTone(523.25, 0.22, 0, 'sine', 0.07); // C5
    playTone(659.25, 0.22, 0.07, 'sine', 0.07); // E5
    playTone(783.99, 0.3, 0.14, 'triangle', 0.06); // G5
  },
  portalEnter(enabled: boolean) {
    if (!enabled) return;
    [392.0, 493.88, 587.33, 783.99, 987.77].forEach((freq, i) => {
      playTone(freq, 0.45, i * 0.08, 'sine', 0.06);
    });
  },
  discovery(enabled: boolean) {
    if (!enabled) return;
    playTone(659.25, 0.2, 0, 'triangle', 0.06);
    playTone(880.0, 0.28, 0.09, 'sine', 0.07);
  },
  celebrate(enabled: boolean) {
    if (!enabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => playTone(n, 0.38, idx * 0.09, 'triangle', 0.07));
  },
  gentleReflect(enabled: boolean) {
    if (!enabled) return;
    playTone(440, 0.3, 0, 'sine', 0.05);
    playTone(523.25, 0.4, 0.12, 'sine', 0.05);
  },
};
