import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { animateCharacterRig, createCharacterRig, createNpcRig } from '../three/characters';
import {
  AnimatedEnvRefs,
  createAstrolabe,
  createCherryBlossomTree,
  createCozyCottage,
  createFloatingIslandBase,
  createFlowerPatch,
  createGrassTexture,
  createGreatCanopyTree,
  createLanternPost,
  createLibraryTower,
  createMagicParticles,
  createPortalArchway,
  createRumorTablet,
  createSignpost,
  createSproutCluster,
  createStoneTexture,
  createTruthShield,
  createWispCreature,
} from '../three/worldBuilder';
import { CharacterId, ChoiceKey, LevelId, ScreenId, WorldId } from '../types/game';

interface AwalimViewportProps {
  screen: ScreenId;
  selectedCharacter: CharacterId;
  activeWorld: WorldId;
  activeLevel: LevelId;
  selectedChoice: ChoiceKey | null;
  storyBeatIndex: number;
  consequenceBeatIndex: number;
  missionBurstAt: number;
  cameraFocus?: 'wide' | 'lead' | 'npc' | 'prop';
  unlockedMaxLevel: LevelId;
  completedLevels: LevelId[];
  restoredLevels: LevelId[];
  onSelectCharacterIn3D?: (id: CharacterId) => void;
  onSelectLevelBeacon?: (levelId: LevelId) => void;
  onDiscoverSpot?: (spotId: string) => void;
  onSelectStoryHotspot?: (hotspotId: string) => void;
}

const WORLD_CENTERS: Record<WorldId, [number, number, number]> = {
  1: [0, 0, 0],
  2: [-85, 0, 0],
  3: [0, 0, 85],
};

const _camGoal = new THREE.Vector3();
const _lookGoal = new THREE.Vector3();
const _currentLook = new THREE.Vector3(0, 1.5, 0);
const _moveDir = new THREE.Vector3();
const _companionGoal = new THREE.Vector3();

export const AwalimViewport: React.FC<AwalimViewportProps> = ({
  screen,
  selectedCharacter,
  activeWorld,
  activeLevel,
  selectedChoice,
  storyBeatIndex,
  consequenceBeatIndex,
  missionBurstAt,
  cameraFocus = 'wide',
  unlockedMaxLevel,
  completedLevels,
  restoredLevels,
  onSelectCharacterIn3D,
  onSelectLevelBeacon,
  onDiscoverSpot,
  onSelectStoryHotspot,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFallback, setWebglFallback] = useState(false);

  const stateRef = useRef({
    screen,
    selectedCharacter,
    activeWorld,
    activeLevel,
    selectedChoice,
    storyBeatIndex,
    consequenceBeatIndex,
    missionBurstAt,
    cameraFocus,
    unlockedMaxLevel,
    completedLevels,
    restoredLevels,
  });
  stateRef.current = {
    screen,
    selectedCharacter,
    activeWorld,
    activeLevel,
    selectedChoice,
    storyBeatIndex,
    consequenceBeatIndex,
    missionBurstAt,
    cameraFocus,
    unlockedMaxLevel,
    completedLevels,
    restoredLevels,
  };

  const callbacksRef = useRef({
    onSelectCharacterIn3D,
    onSelectLevelBeacon,
    onDiscoverSpot,
    onSelectStoryHotspot,
  });
  callbacksRef.current = {
    onSelectCharacterIn3D,
    onSelectLevelBeacon,
    onDiscoverSpot,
    onSelectStoryHotspot,
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFallback(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFallback(true);
    };
    const onContextRestored = () => {
      setWebglFallback(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x101f38);
    scene.fog = new THREE.FogExp2(0x101f38, 0.0135);

    const camera = new THREE.PerspectiveCamera(
      46,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      240
    );
    camera.position.set(0, 2.5, -52);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0x9c78d3, 0x101f38, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff0d8, 1.55);
    keyLight.position.set(16, 26, 18);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 75;
    keyLight.shadow.camera.left = -22;
    keyLight.shadow.camera.right = 22;
    keyLight.shadow.camera.top = 22;
    keyLight.shadow.camera.bottom = -22;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x55ddf2, 0.75);
    rimLight.position.set(-18, 12, -22);
    scene.add(rimLight);

    const grassTex = createGrassTexture(renderer);
    const stoneTex = createStoneTexture(renderer);

    const envRefs: AnimatedEnvRefs = {
      portalRings: [],
      portalCore: null,
      waterfalls: [],
      lanternFlames: [],
      wisps: [],
      petals: null,
      goldParticles: null,
      floatingIslands: [],
      beacons: [],
      bridgeCenterStones: null,
      zaidLanternFlame: null,
      astrolabeRings: [],
      rumorTablets: [],
      archiveLedger: null,
      truthShield: null,
      mysteryScroll: null,
      fallenBranch: null,
      forestSprouts: [],
      canopyWindows: [],
    };

    const clickables: THREE.Object3D[] = [];
    const registerClickable = (mesh: THREE.Object3D, payload: Record<string, unknown>) => {
      mesh.userData = { ...mesh.userData, ...payload };
      clickables.push(mesh);
    };

    // SKY STARS
    const stars = createMagicParticles(420, 125, 10, 58, 0xfff0d8, 0.28);
    scene.add(stars);

    // ==================== STAGE A: WELCOME PORTAL SANCTUARY (0, 0, -60) ====================
    const welcomeGroup = new THREE.Group();
    welcomeGroup.position.set(0, 0, -60);
    scene.add(welcomeGroup);

    welcomeGroup.add(createFloatingIslandBase(8.2, 6.5, grassTex, stoneTex));
    const { group: portalArch, core: portalCore } = createPortalArchway(envRefs.portalRings, stoneTex);
    portalArch.position.set(0, 0, -3.2);
    welcomeGroup.add(portalArch);
    envRefs.portalCore = portalCore;

    const welcomeTreeLeft = createCherryBlossomTree(1.25);
    welcomeTreeLeft.position.set(-4.8, 0, -2.2);
    welcomeGroup.add(welcomeTreeLeft);

    const welcomeTreeRight = createCherryBlossomTree(1.1);
    welcomeTreeRight.position.set(4.9, 0, -2.6);
    welcomeGroup.add(welcomeTreeRight);

    const wLantern1 = createLanternPost(envRefs.lanternFlames, true, 1.8);
    wLantern1.position.set(-2.9, 0, 0.6);
    wLantern1.rotation.y = 0.5;
    welcomeGroup.add(wLantern1);

    const wLantern2 = createLanternPost(envRefs.lanternFlames, true, 1.8);
    wLantern2.position.set(2.9, 0, 0.6);
    wLantern2.rotation.y = Math.PI - 0.5;
    welcomeGroup.add(wLantern2);

    const welcomeAlma = createCharacterRig('alma', 1.0);
    welcomeAlma.root.position.set(-0.85, 0, 1.15);
    welcomeAlma.root.rotation.y = Math.PI * 0.88;
    welcomeGroup.add(welcomeAlma.root);

    const welcomeYasser = createCharacterRig('yasser', 1.02);
    welcomeYasser.root.position.set(0.85, 0, 1.15);
    welcomeYasser.root.rotation.y = -Math.PI * 0.88;
    welcomeGroup.add(welcomeYasser.root);

    // ==================== STAGE B: CHARACTER SELECTION STAGE (60, 0, 0) ====================
    const charStage = new THREE.Group();
    charStage.position.set(60, 0, 0);
    scene.add(charStage);

    charStage.add(createFloatingIslandBase(6.2, 5.2, grassTex, stoneTex));

    const charTree = createCherryBlossomTree(1.1);
    charTree.position.set(0, 0, -3.2);
    charStage.add(charTree);

    const pedMat = new THREE.MeshStandardMaterial({
      map: stoneTex,
      color: 0x25466b,
      roughness: 0.72,
    });

    const almaPedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.2, 0.25, 24), pedMat);
    almaPedestal.position.set(-1.55, 0.125, 0.2);
    almaPedestal.receiveShadow = true;
    charStage.add(almaPedestal);

    const almaRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.12, 0.045, 8, 32),
      new THREE.MeshStandardMaterial({
        color: 0xe78cb5,
        emissive: 0xe78cb5,
        emissiveIntensity: 1.3,
      })
    );
    almaRing.rotation.x = Math.PI / 2;
    almaRing.position.set(-1.55, 0.26, 0.2);
    charStage.add(almaRing);

    const yasserPedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.2, 0.25, 24), pedMat);
    yasserPedestal.position.set(1.55, 0.125, 0.2);
    yasserPedestal.receiveShadow = true;
    charStage.add(yasserPedestal);

    const yasserRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.12, 0.045, 8, 32),
      new THREE.MeshStandardMaterial({
        color: 0x55ddf2,
        emissive: 0x55ddf2,
        emissiveIntensity: 1.3,
      })
    );
    yasserRing.rotation.x = Math.PI / 2;
    yasserRing.position.set(1.55, 0.26, 0.2);
    charStage.add(yasserRing);

    const stageAlma = createCharacterRig('alma', 1.15);
    stageAlma.root.position.set(-1.55, 0.25, 0.2);
    charStage.add(stageAlma.root);
    registerClickable(stageAlma.hitBox, { type: 'selectCharacter', id: 'alma' });

    const stageYasser = createCharacterRig('yasser', 1.17);
    stageYasser.root.position.set(1.55, 0.25, 0.2);
    charStage.add(stageYasser.root);
    registerClickable(stageYasser.hitBox, { type: 'selectCharacter', id: 'yasser' });

    const charSpot = new THREE.PointLight(0xfff0d8, 2.8, 12, 1.5);
    charSpot.position.set(0, 3.6, 2.8);
    charStage.add(charSpot);

    const pathMat = new THREE.MeshStandardMaterial({
      map: stoneTex,
      color: 0x2e547e,
      roughness: 0.85,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });

    // ==================== STAGE C: WORLD 1 — FRIENDSHIP ISLAND (0, 0, 0) ====================
    const islandGroup = new THREE.Group();
    scene.add(islandGroup);

    islandGroup.add(createFloatingIslandBase(16.8, 11.5, grassTex, stoneTex));

    const walkPlane1 = new THREE.Mesh(
      new THREE.CircleGeometry(15.2, 32),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    walkPlane1.rotation.x = -Math.PI / 2;
    walkPlane1.position.y = 0.02;
    islandGroup.add(walkPlane1);
    registerClickable(walkPlane1, { type: 'walkGround', worldId: 1 });

    const centerPlaza = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.25, 0.08, 24), pathMat);
    centerPlaza.position.set(0, 0.04, 1.2);
    centerPlaza.receiveShadow = true;
    islandGroup.add(centerPlaza);

    const addSteppingPath = (
      parent: THREE.Group,
      from: [number, number],
      to: [number, number],
      steps: number
    ) => {
      for (let i = 1; i < steps; i++) {
        const tVal = i / steps;
        const x = THREE.MathUtils.lerp(from[0], to[0], tVal);
        const z = THREE.MathUtils.lerp(from[1], to[1], tVal);
        const stone = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.54, 0.06, 10), pathMat);
        stone.position.set(x, 0.03, z);
        stone.receiveShadow = true;
        parent.add(stone);
      }
    };
    addSteppingPath(islandGroup, [0, 1.2], [-6.8, 4.6], 6);
    addSteppingPath(islandGroup, [0, 1.2], [0, -5.2], 5);
    addSteppingPath(islandGroup, [0, 1.2], [7.8, 3.4], 6);

    const isletConfigs: [number, number, number, number, boolean][] = [
      [-23, 3.5, -18, 4.2, true],
      [24, 4.5, -15, 3.6, true],
      [-20, -1.5, 16, 3.2, false],
      [21, 1.5, 17, 3.8, true],
    ];
    isletConfigs.forEach(([x, y, z, r, hasTree], idx) => {
      const islet = new THREE.Group();
      islet.position.set(x, y, z);
      islet.add(createFloatingIslandBase(r, r * 1.1, grassTex, stoneTex));
      if (hasTree) {
        islet.add(createCherryBlossomTree(0.85));
      }
      scene.add(islet);
      envRefs.floatingIslands.push({ group: islet, baseY: y, phase: idx * 1.4 });
    });

    const treePlacements: [number, number, number][] = [
      [-10.5, 1.5, 1.25],
      [-12.2, 7.4, 1.12],
      [3.2, 10.2, 0.95],
      [11.2, -3.2, 1.15],
      [-10.2, -8.5, 1.1],
      [6.4, -10.4, 1.0],
    ];
    treePlacements.forEach(([x, z, sc], idx) => {
      const tree = createCherryBlossomTree(sc);
      tree.position.set(x, 0, z);
      islandGroup.add(tree);
      if (idx === 0) {
        const hit = new THREE.Mesh(
          new THREE.CylinderGeometry(1.4, 1.4, 3.4, 8),
          new THREE.MeshBasicMaterial({ visible: false })
        );
        hit.position.set(x, 1.7, z);
        islandGroup.add(hit);
        registerClickable(hit, { type: 'discover', id: 'cherry_tree', worldId: 1 });
      }
    });

    const lanternPositions: [number, number, number][] = [
      [-3.2, 3.4, 0.4],
      [-0.8, -2.5, -1.5],
      [4.2, 2.2, 2.7],
      [9.4, 0.8, 2.2],
      [-8.6, 5.8, 0.2],
    ];
    lanternPositions.forEach(([x, z, rot], i) => {
      const post = createLanternPost(envRefs.lanternFlames, i < 3, 1.9);
      post.position.set(x, 0, z);
      post.rotation.y = rot;
      islandGroup.add(post);
    });

    const flowerPositions: [number, number, number][] = [
      [-5.2, 6.2, 0xe78cb5],
      [-8.4, 2.8, 0x55ddf2],
      [2.8, 4.6, 0xe78cb5],
      [5.5, -3.5, 0x9c78d3],
      [-4.5, -4.8, 0xf6bd68],
      [10.5, 5.2, 0xe78cb5],
    ];
    flowerPositions.forEach(([x, z, col]) => {
      const patch = createFlowerPatch(col);
      patch.position.set(x, 0, z);
      islandGroup.add(patch);
    });

    const wispConfigs: [number, number, number, number][] = [
      [-4.5, 1.6, 4.2, 0x55ddf2],
      [1.8, 1.9, -4.5, 0xe78cb5],
      [6.2, 1.7, 5.4, 0xf6bd68],
    ];
    wispConfigs.forEach(([x, y, z, col], i) => {
      const wisp = createWispCreature(col);
      wisp.position.set(x, y, z);
      islandGroup.add(wisp);
      envRefs.wisps.push({ group: wisp, basePos: new THREE.Vector3(x, y, z), phase: i * 2.1 });
    });

    const cottageMain = createCozyCottage(1.1);
    cottageMain.position.set(11.2, 0, 2.6);
    cottageMain.rotation.y = -Math.PI * 0.65;
    islandGroup.add(cottageMain);
    const cottageHit = new THREE.Mesh(
      new THREE.CylinderGeometry(1.6, 1.6, 2.8, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    cottageHit.position.set(11.2, 1.4, 2.6);
    islandGroup.add(cottageHit);
    registerClickable(cottageHit, { type: 'discover', id: 'cottage', worldId: 1 });

    const cottageSecond = createCozyCottage(0.88);
    cottageSecond.position.set(8.6, 0, 8.2);
    cottageSecond.rotation.y = -Math.PI * 0.85;
    islandGroup.add(cottageSecond);

    // CHAPTER 1 ZONE — CHERRY BLOSSOM MEADOW
    const fountainMat = new THREE.MeshStandardMaterial({ map: stoneTex, color: 0x3b638f, roughness: 0.7 });
    const fountainRim = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.16, 10, 24), fountainMat);
    fountainRim.rotation.x = Math.PI / 2;
    fountainRim.position.set(-5.8, 0.16, 6.2);
    islandGroup.add(fountainRim);

    const fountainWaterMat = new THREE.MeshStandardMaterial({
      color: 0x55ddf2,
      emissive: 0x32b8b5,
      emissiveIntensity: 0.6,
      roughness: 0.15,
    });
    const fountainWater = new THREE.Mesh(new THREE.CircleGeometry(1.05, 24), fountainWaterMat);
    fountainWater.rotation.x = -Math.PI / 2;
    fountainWater.position.set(-5.8, 0.14, 6.2);
    islandGroup.add(fountainWater);

    const benchMat = new THREE.MeshStandardMaterial({ color: 0x5d3d2e, roughness: 0.8 });
    const benchSeat = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.1, 0.5), benchMat);
    benchSeat.position.set(-9.2, 0.38, 4.0);
    benchSeat.rotation.y = 0.7;
    benchSeat.castShadow = true;
    islandGroup.add(benchSeat);

    const linaNpc = createNpcRig('lina', 0.9);
    linaNpc.root.position.set(-9.0, 0, 4.15);
    linaNpc.root.rotation.y = 0.85;
    islandGroup.add(linaNpc.root);
    registerClickable(linaNpc.hitBox, { type: 'storyHotspot', id: 'lina', level: 1 });

    const mayaNpc = createNpcRig('maya', 0.9);
    mayaNpc.root.position.set(-4.8, 0, 6.8);
    mayaNpc.root.rotation.y = -2.2;
    islandGroup.add(mayaNpc.root);
    registerClickable(mayaNpc.hitBox, { type: 'storyHotspot', id: 'players', level: 1 });

    const kidBlueNpc = createNpcRig('kid_blue', 0.88);
    kidBlueNpc.root.position.set(-5.7, 0, 7.6);
    kidBlueNpc.root.rotation.y = 2.6;
    islandGroup.add(kidBlueNpc.root);
    registerClickable(kidBlueNpc.hitBox, { type: 'storyHotspot', id: 'players', level: 1 });

    const l1LanternFlames: THREE.Mesh[] = [];
    const l1Lantern = createLanternPost(l1LanternFlames, false, 1.5);
    l1Lantern.position.set(-7.2, 0, 2.7);
    islandGroup.add(l1Lantern);
    const l1LanternHit = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 1.8, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    l1LanternHit.position.set(-7.2, 0.9, 2.7);
    islandGroup.add(l1LanternHit);
    registerClickable(l1LanternHit, { type: 'storyHotspot', id: 'lantern', level: 1 });

    // CHAPTER 2 ZONE — CRYSTAL WATERFALL & BROKEN BRIDGE
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x55ddf2,
      emissive: 0x32b8b5,
      emissiveIntensity: 0.55,
      roughness: 0.15,
      transparent: true,
      opacity: 0.88,
    });
    const stream = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.08, 2.6), waterMat);
    stream.position.set(0, 0.05, -8.8);
    islandGroup.add(stream);
    envRefs.waterfalls.push(stream);

    const waterfall = new THREE.Mesh(new THREE.BoxGeometry(2.8, 8.5, 0.45), waterMat);
    waterfall.position.set(-4.8, -4.1, -13.6);
    islandGroup.add(waterfall);
    envRefs.waterfalls.push(waterfall);

    const wfHit = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 3.2, 3.2),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    wfHit.position.set(-4.8, 0.8, -11.5);
    islandGroup.add(wfHit);
    registerClickable(wfHit, { type: 'discover', id: 'waterfall', worldId: 1 });

    const bridgeLeft = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.45, 2.2), pathMat);
    bridgeLeft.position.set(0, 0.25, -7.2);
    bridgeLeft.castShadow = true;
    islandGroup.add(bridgeLeft);

    const bridgeRight = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.45, 2.2), pathMat);
    bridgeRight.position.set(0, 0.25, -10.5);
    bridgeRight.castShadow = true;
    islandGroup.add(bridgeRight);

    const bridgeCenterStones = new THREE.Group();
    const centerSlab = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.35, 1.5),
      new THREE.MeshStandardMaterial({
        color: 0xf6bd68,
        emissive: 0xf6bd68,
        emissiveIntensity: 0.42,
        roughness: 0.42,
      })
    );
    bridgeCenterStones.add(centerSlab);
    bridgeCenterStones.position.set(0, -1.6, -8.85);
    islandGroup.add(bridgeCenterStones);
    envRefs.bridgeCenterStones = bridgeCenterStones;

    const looseStones: THREE.Mesh[] = [];
    const looseStoneHomes: [number, number, number][] = [
      [-1.8, 0.18, -6.5],
      [-2.3, 0.16, -7.0],
      [1.9, 0.17, -6.8],
    ];
    looseStoneHomes.forEach(([sx, sy, sz]) => {
      const st = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.28, 0),
        new THREE.MeshStandardMaterial({
          color: 0x55ddf2,
          emissive: 0x32b8b5,
          emissiveIntensity: 0.45,
          roughness: 0.35,
        })
      );
      st.position.set(sx, sy, sz);
      islandGroup.add(st);
      looseStones.push(st);
    });
    const stonesHit = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 1.2, 1.8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    stonesHit.position.set(-1.9, 0.5, -6.7);
    islandGroup.add(stonesHit);
    registerClickable(stonesHit, { type: 'storyHotspot', id: 'bridge_stones', level: 2 });

    const samiNpc = createNpcRig('sami', 0.92);
    samiNpc.root.position.set(-1.55, 0, -5.8);
    samiNpc.root.rotation.y = 0.5;
    islandGroup.add(samiNpc.root);
    registerClickable(samiNpc.hitBox, { type: 'storyHotspot', id: 'sami', level: 2 });

    const noorNpc = createNpcRig('noor', 0.9);
    noorNpc.root.position.set(1.45, 0, -5.9);
    noorNpc.root.rotation.y = -0.6;
    islandGroup.add(noorNpc.root);
    registerClickable(noorNpc.hitBox, { type: 'storyHotspot', id: 'noor', level: 2 });

    const tariqNpc = createNpcRig('tariq', 0.9);
    tariqNpc.root.position.set(1.75, 0, -7.1);
    tariqNpc.root.rotation.y = -1.1;
    islandGroup.add(tariqNpc.root);
    registerClickable(tariqNpc.hitBox, { type: 'storyHotspot', id: 'noor', level: 2 });

    // CHAPTER 3 ZONE — LANTERN VILLAGE SQUARE
    const sqPlaza = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.8, 0.08, 20), pathMat);
    sqPlaza.position.set(8.0, 0.04, 3.8);
    sqPlaza.receiveShadow = true;
    islandGroup.add(sqPlaza);

    const zaidNpc = createNpcRig('zaid', 0.9);
    zaidNpc.root.position.set(7.4, 0, 4.7);
    zaidNpc.root.rotation.y = -0.5;
    islandGroup.add(zaidNpc.root);
    registerClickable(zaidNpc.hitBox, { type: 'storyHotspot', id: 'zaid', level: 3 });

    const zaidLanternGroup = new THREE.Group();
    zaidLanternGroup.position.set(7.0, 0.52, 4.95);
    const zlFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.28, 0.22),
      new THREE.MeshStandardMaterial({ color: 0x6e4e37, roughness: 0.75 })
    );
    zaidLanternGroup.add(zlFrame);
    const zlFlame = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 10, 10),
      new THREE.MeshStandardMaterial({
        color: 0xf6bd68,
        emissive: 0xf6bd68,
        emissiveIntensity: 1.5,
      })
    );
    zaidLanternGroup.add(zlFlame);
    envRefs.zaidLanternFlame = zlFlame;
    islandGroup.add(zaidLanternGroup);
    const zlHit = new THREE.Mesh(
      new THREE.SphereGeometry(0.45, 8, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    zlHit.position.copy(zaidLanternGroup.position);
    islandGroup.add(zlHit);
    registerClickable(zlHit, { type: 'storyHotspot', id: 'lantern_craft', level: 3 });

    const teaser1Npc = createNpcRig('teaser1', 0.92);
    teaser1Npc.root.position.set(6.2, 0, 3.1);
    teaser1Npc.root.rotation.y = 0.8;
    islandGroup.add(teaser1Npc.root);

    const teaser2Npc = createNpcRig('teaser2', 0.92);
    teaser2Npc.root.position.set(7.1, 0, 2.4);
    teaser2Npc.root.rotation.y = 0.2;
    islandGroup.add(teaser2Npc.root);

    const elderNpc = createNpcRig('elder', 1.0);
    elderNpc.root.position.set(9.8, 0, 3.6);
    elderNpc.root.rotation.y = -1.4;
    islandGroup.add(elderNpc.root);
    registerClickable(elderNpc.hitBox, { type: 'storyHotspot', id: 'elder', level: 3 });

    // ==================== STAGE D: WORLD 2 — TRUTH CITY (-85, 0, 0) ====================
    const truthGroup = new THREE.Group();
    truthGroup.position.set(WORLD_CENTERS[2][0], WORLD_CENTERS[2][1], WORLD_CENTERS[2][2]);
    scene.add(truthGroup);

    truthGroup.add(createFloatingIslandBase(16.5, 11.5, grassTex, stoneTex));

    const walkPlane2 = new THREE.Mesh(
      new THREE.CircleGeometry(15.0, 32),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    walkPlane2.rotation.x = -Math.PI / 2;
    walkPlane2.position.y = 0.02;
    truthGroup.add(walkPlane2);
    registerClickable(walkPlane2, { type: 'walkGround', worldId: 2 });

    const truthPlaza = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.8, 0.08, 24), pathMat);
    truthPlaza.position.set(0, 0.04, -1.2);
    truthPlaza.receiveShadow = true;
    truthGroup.add(truthPlaza);
    addSteppingPath(truthGroup, [0, -1.2], [-3.2, -3.5], 4);
    addSteppingPath(truthGroup, [0, -1.2], [5.8, 3.8], 6);

    // Library towers & Astrolabe
    const towerCenter = createLibraryTower(1.25, stoneTex);
    towerCenter.position.set(-0.5, 0, -10.8);
    truthGroup.add(towerCenter);
    const astrolabe = createAstrolabe(envRefs.astrolabeRings);
    astrolabe.position.set(-0.5, 8.1, -10.8);
    truthGroup.add(astrolabe);
    const astroHit = new THREE.Mesh(
      new THREE.CylinderGeometry(1.5, 1.5, 7.5, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    astroHit.position.set(-0.5, 3.7, -10.8);
    truthGroup.add(astroHit);
    registerClickable(astroHit, { type: 'discover', id: 'astrolabe_tower', worldId: 2 });

    const towerLeft = createLibraryTower(0.95, stoneTex);
    towerLeft.position.set(-8.6, 0, -7.2);
    truthGroup.add(towerLeft);

    const towerRight = createLibraryTower(1.05, stoneTex);
    towerRight.position.set(9.4, 0, -6.5);
    truthGroup.add(towerRight);

    // Fountain of Clear Proof
    const truthFountainRim = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.16, 10, 24), fountainMat);
    truthFountainRim.rotation.x = Math.PI / 2;
    truthFountainRim.position.set(-3.0, 0.16, -6.2);
    truthGroup.add(truthFountainRim);
    const truthFountainWater = new THREE.Mesh(
      new THREE.CircleGeometry(1.18, 24),
      new THREE.MeshStandardMaterial({
        color: 0x55ddf2,
        emissive: 0x55ddf2,
        emissiveIntensity: 0.75,
        roughness: 0.12,
      })
    );
    truthFountainWater.rotation.x = -Math.PI / 2;
    truthFountainWater.position.set(-3.0, 0.15, -6.2);
    truthGroup.add(truthFountainWater);
    const tfHit = new THREE.Mesh(
      new THREE.CylinderGeometry(1.4, 1.4, 1.4, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    tfHit.position.set(-3.0, 0.7, -6.2);
    truthGroup.add(tfHit);
    registerClickable(tfHit, { type: 'discover', id: 'truth_fountain', worldId: 2 });

    [
      [-5.5, 1.2, 0.3],
      [2.6, 0.5, 2.2],
      [7.8, 1.8, 2.8],
      [-7.2, -3.5, 0.8],
    ].forEach(([lx, lz, rot]) => {
      const lp = createLanternPost(envRefs.lanternFlames, false, 1.9);
      lp.position.set(lx, 0, lz);
      lp.rotation.y = rot;
      truthGroup.add(lp);
    });

    // CHAPTER 4 ZONE: Rumor Tablets + Archive Ledger + Rami, Layla, Kareem
    const rumorCoords: [number, number, number][] = [
      [-3.5, 2.15, -4.6],
      [-2.1, 2.35, -5.1],
      [-4.6, 2.05, -5.6],
    ];
    rumorCoords.forEach(([rx, ry, rz]) => {
      const tab = createRumorTablet(0x9c78d3);
      tab.position.set(rx, ry, rz);
      truthGroup.add(tab);
      envRefs.rumorTablets.push(tab);
    });

    const archiveLedger = createRumorTablet(0xf6bd68);
    archiveLedger.position.set(-3.4, 1.05, -3.4);
    archiveLedger.scale.setScalar(0.85);
    truthGroup.add(archiveLedger);
    envRefs.archiveLedger = archiveLedger;
    const ledgerHit = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 1.1, 1.1),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    ledgerHit.position.copy(archiveLedger.position);
    truthGroup.add(ledgerHit);
    registerClickable(ledgerHit, { type: 'storyHotspot', id: 'ledger', level: 4 });

    const ramiNpc = createNpcRig('rami', 0.92);
    ramiNpc.root.position.set(-5.3, 0, -5.1);
    ramiNpc.root.rotation.y = 0.8;
    truthGroup.add(ramiNpc.root);
    registerClickable(ramiNpc.hitBox, { type: 'storyHotspot', id: 'rami', level: 4 });

    const laylaNpc = createNpcRig('layla', 0.9);
    laylaNpc.root.position.set(-1.6, 0, -4.5);
    laylaNpc.root.rotation.y = -0.9;
    truthGroup.add(laylaNpc.root);
    registerClickable(laylaNpc.hitBox, { type: 'storyHotspot', id: 'layla', level: 4 });

    const kareemNpc = createNpcRig('kareem', 0.9);
    kareemNpc.root.position.set(-0.9, 0, -5.4);
    kareemNpc.root.rotation.y = -1.2;
    truthGroup.add(kareemNpc.root);
    registerClickable(kareemNpc.hitBox, { type: 'storyHotspot', id: 'layla', level: 4 });

    // CHAPTER 5 ZONE: Hana, Inspector Nabil, Mystery Scroll, Truth Shield
    const hanaNpc = createNpcRig('hana', 0.9);
    hanaNpc.root.position.set(5.2, 0, 4.9);
    hanaNpc.root.rotation.y = 1.1;
    truthGroup.add(hanaNpc.root);
    registerClickable(hanaNpc.hitBox, { type: 'storyHotspot', id: 'hana', level: 5 });

    const nabilNpc = createNpcRig('nabil', 0.98);
    nabilNpc.root.position.set(8.2, 0, 3.4);
    nabilNpc.root.rotation.y = -1.2;
    truthGroup.add(nabilNpc.root);
    registerClickable(nabilNpc.hitBox, { type: 'storyHotspot', id: 'nabil', level: 5 });

    const mysteryScroll = createRumorTablet(0xe78cb5);
    mysteryScroll.position.set(6.3, 1.25, 4.8);
    truthGroup.add(mysteryScroll);
    envRefs.mysteryScroll = mysteryScroll;
    const scrollHit = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 1.1, 1.1),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    scrollHit.position.copy(mysteryScroll.position);
    truthGroup.add(scrollHit);
    registerClickable(scrollHit, { type: 'storyHotspot', id: 'mystery_scroll', level: 5 });

    const truthShield = createTruthShield();
    truthShield.position.set(6.3, 1.25, 4.8);
    truthShield.scale.setScalar(0.01);
    truthShield.visible = false;
    truthGroup.add(truthShield);
    envRefs.truthShield = truthShield;

    // ==================== STAGE E: WORLD 3 — THE CHOICE KINGDOM (0, 0, 85) ====================
    const choiceGroup = new THREE.Group();
    choiceGroup.position.set(WORLD_CENTERS[3][0], WORLD_CENTERS[3][1], WORLD_CENTERS[3][2]);
    scene.add(choiceGroup);

    choiceGroup.add(createFloatingIslandBase(16.5, 11.5, grassTex, stoneTex));

    const walkPlane3 = new THREE.Mesh(
      new THREE.CircleGeometry(15.0, 32),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    walkPlane3.rotation.x = -Math.PI / 2;
    walkPlane3.position.y = 0.02;
    choiceGroup.add(walkPlane3);
    registerClickable(walkPlane3, { type: 'walkGround', worldId: 3 });

    const forestPlaza = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.8, 0.08, 20), pathMat);
    forestPlaza.position.set(-1.0, 0.04, 1.5);
    forestPlaza.receiveShadow = true;
    choiceGroup.add(forestPlaza);
    addSteppingPath(choiceGroup, [-1.0, 1.5], [-4.2, 5.0], 5);
    addSteppingPath(choiceGroup, [-1.0, 1.5], [3.6, -3.5], 6);

    // Great Canopy Treehouse
    const greatTree = createGreatCanopyTree(envRefs.canopyWindows);
    greatTree.position.set(6.2, 0, -6.8);
    choiceGroup.add(greatTree);
    const greatTreeHit = new THREE.Mesh(
      new THREE.CylinderGeometry(2.0, 2.0, 4.5, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    greatTreeHit.position.set(6.2, 2.2, -6.8);
    choiceGroup.add(greatTreeHit);
    registerClickable(greatTreeHit, { type: 'discover', id: 'great_canopy_tree', worldId: 3 });

    // Accent cherry/forest trees around the outer rim (never blocking cameras!)
    [
      [-11.2, -4.5, 1.15],
      [-11.5, 6.2, 1.0],
      [11.2, 4.5, 1.1],
      [-2.5, -11.4, 1.05],
    ].forEach(([tx, tz, sc]) => {
      const tr = createCherryBlossomTree(sc);
      tr.position.set(tx, 0, tz);
      choiceGroup.add(tr);
    });

    // Forest Stream & Waterfall
    const forestStream = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.08, 2.2), waterMat);
    forestStream.position.set(1.5, 0.05, -7.8);
    choiceGroup.add(forestStream);
    envRefs.waterfalls.push(forestStream);

    const forestWaterfall = new THREE.Mesh(new THREE.BoxGeometry(2.4, 8.5, 0.45), waterMat);
    forestWaterfall.position.set(-4.5, -4.1, -13.4);
    choiceGroup.add(forestWaterfall);
    envRefs.waterfalls.push(forestWaterfall);

    const wf3Hit = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 3.2, 3.2),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    wf3Hit.position.set(-3.0, 0.9, -9.5);
    choiceGroup.add(wf3Hit);
    registerClickable(wf3Hit, { type: 'discover', id: 'whispering_falls', worldId: 3 });

    // Crossroads Signpost (Chapter 6)
    const signpost = createSignpost();
    signpost.position.set(-4.2, 0, 3.5);
    choiceGroup.add(signpost);
    const signHit = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.65, 2.0, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    signHit.position.set(-4.2, 1.0, 3.5);
    choiceGroup.add(signHit);
    registerClickable(signHit, { type: 'storyHotspot', id: 'signpost', level: 6 });

    const joudNpc = createNpcRig('joud', 0.9);
    joudNpc.root.position.set(-5.6, 0, 3.6);
    joudNpc.root.rotation.y = -2.2;
    choiceGroup.add(joudNpc.root);
    registerClickable(joudNpc.hitBox, { type: 'storyHotspot', id: 'joud', level: 6 });

    const farisNpc = createNpcRig('faris', 0.92);
    farisNpc.root.position.set(-2.7, 0, 3.7);
    farisNpc.root.rotation.y = 2.1;
    choiceGroup.add(farisNpc.root);
    registerClickable(farisNpc.hitBox, { type: 'storyHotspot', id: 'faris', level: 6 });

    // Chapter 7 Zone: Malak, Tarek, Fallen Branch, Sprout Clusters
    const malakNpc = createNpcRig('malak', 0.9);
    malakNpc.root.position.set(2.1, 0, -5.0);
    malakNpc.root.rotation.y = 0.4;
    choiceGroup.add(malakNpc.root);
    registerClickable(malakNpc.hitBox, { type: 'storyHotspot', id: 'malak', level: 7 });

    const tarekNpc = createNpcRig('tarek', 0.92);
    tarekNpc.root.position.set(5.3, 0, -4.3);
    tarekNpc.root.rotation.y = -0.6;
    choiceGroup.add(tarekNpc.root);
    registerClickable(tarekNpc.hitBox, { type: 'storyHotspot', id: 'tarek', level: 7 });

    const fallenBranch = new THREE.Group();
    const branchLog = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.24, 2.5, 8),
      new THREE.MeshStandardMaterial({ color: 0x4b3328, roughness: 0.9 })
    );
    branchLog.rotation.z = Math.PI / 2 - 0.12;
    fallenBranch.add(branchLog);
    fallenBranch.position.set(2.4, 0.25, -7.2);
    choiceGroup.add(fallenBranch);
    envRefs.fallenBranch = fallenBranch;
    const rootsHit = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 1.2, 1.8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    rootsHit.position.set(2.4, 0.6, -7.2);
    choiceGroup.add(rootsHit);
    registerClickable(rootsHit, { type: 'storyHotspot', id: 'great_roots', level: 7 });

    [
      [1.4, -5.9],
      [2.6, -5.7],
      [3.9, -5.8],
      [4.9, -5.5],
      [6.2, -4.6],
      [3.2, -6.2],
    ].forEach(([sx, sz]) => {
      const sp = createSproutCluster();
      sp.position.set(sx, 0, sz);
      sp.scale.setScalar(0.01);
      sp.visible = false;
      choiceGroup.add(sp);
      envRefs.forestSprouts.push(sp);
    });

    // ==================== CHAPTER BEACONS ACROSS ALL 3 WORLDS ====================
    const beaconConfigs: { id: LevelId; worldId: WorldId; parent: THREE.Group; x: number; z: number }[] = [
      { id: 1, worldId: 1, parent: islandGroup, x: -6.8, z: 4.6 },
      { id: 2, worldId: 1, parent: islandGroup, x: 0, z: -5.0 },
      { id: 3, worldId: 1, parent: islandGroup, x: 7.8, z: 3.4 },
      { id: 4, worldId: 2, parent: truthGroup, x: -3.2, z: -3.4 },
      { id: 5, worldId: 2, parent: truthGroup, x: 5.8, z: 3.8 },
      { id: 6, worldId: 3, parent: choiceGroup, x: -4.2, z: 5.2 },
      { id: 7, worldId: 3, parent: choiceGroup, x: 3.6, z: -3.4 },
    ];
    beaconConfigs.forEach(({ id, worldId, parent, x, z }) => {
      const ringMat = new THREE.MeshStandardMaterial({
        color: 0x55ddf2,
        emissive: 0x55ddf2,
        emissiveIntensity: 1.1,
        roughness: 0.2,
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.055, 8, 28), ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(x, 0.1, z);
      parent.add(ring);

      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.28, 0),
        new THREE.MeshStandardMaterial({
          color: 0xf6bd68,
          emissive: 0xf6bd68,
          emissiveIntensity: 1.1,
          roughness: 0.2,
          metalness: 0.25,
        })
      );
      crystal.position.set(x, 2.35, z);
      parent.add(crystal);

      const hit = new THREE.Mesh(
        new THREE.CylinderGeometry(1.1, 1.1, 2.8, 10),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hit.position.set(x, 1.4, z);
      parent.add(hit);
      registerClickable(hit, { type: 'levelBeacon', levelId: id, worldId });

      envRefs.beacons.push({ id, worldId, ring, crystal, baseY: 2.35 });
    });

    // ==================== PLAYABLE DUO RIGS (REPOSITIONED ACROSS WORLDS) ====================
    const islandAlma = createCharacterRig('alma', 0.96);
    const islandYasser = createCharacterRig('yasser', 0.98);
    islandAlma.root.position.set(-0.4, 0, 1.2);
    islandYasser.root.position.set(0.55, 0, 1.65);
    scene.add(islandAlma.root);
    scene.add(islandYasser.root);

    const petals = createMagicParticles(140, 18, 0.4, 8.5, 0xe78cb5, 0.16);
    islandGroup.add(petals);
    envRefs.petals = petals;

    const goldDust = createMagicParticles(120, 18, 0.3, 7.5, 0xf6bd68, 0.15);
    islandGroup.add(goldDust);
    envRefs.goldParticles = goldDust;

    const truthDust = createMagicParticles(110, 17, 0.5, 7.5, 0x55ddf2, 0.15);
    truthGroup.add(truthDust);

    const choiceDust = createMagicParticles(120, 17, 0.5, 7.5, 0xf6bd68, 0.16);
    choiceGroup.add(choiceDust);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // INPUT
    const keys: Record<string, boolean> = {};
    let walkTarget: THREE.Vector3 | null = null;
    let charStageSpin = 0;
    let islandOrbitYaw = 0;
    let isDragging = false;
    let dragDistance = 0;
    let lastPointerX = 0;
    let lastActiveWorld: WorldId = stateRef.current.activeWorld;

    const onKeyDown = (e: KeyboardEvent) => {
      keys[e.code] = true;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) {
        walkTarget = null;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys[e.code] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragDistance = 0;
      lastPointerX = e.clientX;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastPointerX;
      lastPointerX = e.clientX;
      dragDistance += Math.abs(dx);
      const curScreen = stateRef.current.screen;
      if (curScreen === 'character') {
        charStageSpin += dx * 0.01;
      } else if (curScreen === 'island') {
        islandOrbitYaw -= dx * 0.006;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      if (dragDistance > 8) return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);

      const hits = raycaster.intersectObjects(clickables, false);
      if (hits.length === 0) return;

      const cur = stateRef.current;
      const priorityHit = hits.find((h) => h.object.userData.type !== 'walkGround') ?? hits[0];
      const data = priorityHit.object.userData;

      if (cur.screen === 'character' && data.type === 'selectCharacter') {
        callbacksRef.current.onSelectCharacterIn3D?.(data.id as CharacterId);
        return;
      }

      if (cur.screen === 'island') {
        if (data.type === 'levelBeacon') {
          callbacksRef.current.onSelectLevelBeacon?.(data.levelId as LevelId);
          return;
        }
        if (data.type === 'discover') {
          callbacksRef.current.onDiscoverSpot?.(data.id as string);
          return;
        }
        if (data.type === 'storyHotspot') {
          callbacksRef.current.onSelectLevelBeacon?.(data.level as LevelId);
          return;
        }
        if (data.type === 'walkGround') {
          const [wx, , wz] = WORLD_CENTERS[cur.activeWorld];
          const pt = priorityHit.point;
          if (Math.hypot(pt.x - wx, pt.z - wz) <= 14.2) {
            walkTarget = new THREE.Vector3(pt.x, 0, pt.z);
          }
          return;
        }
      }

      if (cur.screen === 'story' && data.type === 'storyHotspot' && data.level === cur.activeLevel) {
        callbacksRef.current.onSelectStoryHotspot?.(data.id as string);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();
      const st = stateRef.current;

      const leadRig = st.selectedCharacter === 'alma' ? islandAlma : islandYasser;
      const compRig = st.selectedCharacter === 'alma' ? islandYasser : islandAlma;

      const [worldX, , worldZ] = WORLD_CENTERS[st.activeWorld];
      if (st.activeWorld !== lastActiveWorld) {
        lastActiveWorld = st.activeWorld;
        walkTarget = null;
        leadRig.root.position.set(worldX - 0.4, 0, worldZ + 1.2);
        compRig.root.position.set(worldX + 0.55, 0, worldZ + 1.65);
      }

      const isCelebratingMission =
        st.screen === 'mission' && Date.now() - st.missionBurstAt < 4500;

      // Ambient animations
      envRefs.portalRings.forEach((ring, idx) => {
        ring.rotation.z = elapsed * (idx === 0 ? 0.55 : -0.75);
      });
      if (envRefs.portalCore) {
        (envRefs.portalCore.material as THREE.MeshStandardMaterial).emissiveIntensity =
          0.85 + Math.sin(elapsed * 2.4) * 0.25;
      }
      envRefs.lanternFlames.forEach((fl, idx) => {
        (fl.material as THREE.MeshStandardMaterial).emissiveIntensity =
          1.35 + Math.sin(elapsed * 4.2 + idx) * 0.25;
      });
      envRefs.floatingIslands.forEach((fi) => {
        fi.group.position.y = fi.baseY + Math.sin(elapsed * 0.65 + fi.phase) * 0.45;
      });
      envRefs.wisps.forEach((w) => {
        w.group.position.x = w.basePos.x + Math.sin(elapsed * 1.1 + w.phase) * 0.5;
        w.group.position.y = w.basePos.y + Math.sin(elapsed * 2.2 + w.phase) * 0.22;
        w.group.position.z = w.basePos.z + Math.cos(elapsed * 0.9 + w.phase) * 0.4;
        w.group.rotation.y = elapsed * 0.8;
      });
      if (envRefs.petals) envRefs.petals.rotation.y = elapsed * 0.04;
      if (envRefs.goldParticles) {
        envRefs.goldParticles.rotation.y = -elapsed * (isCelebratingMission ? 0.35 : 0.05);
      }
      truthDust.rotation.y = elapsed * 0.08;
      choiceDust.rotation.y = -elapsed * 0.08;

      envRefs.beacons.forEach((b) => {
        const isRestored = st.restoredLevels.includes(b.id as LevelId);
        const isCompleted = st.completedLevels.includes(b.id as LevelId);
        const isUnlocked =
          b.id === 1 ||
          b.id === 4 ||
          (b.id === 2 && st.completedLevels.includes(1)) ||
          (b.id === 3 && st.completedLevels.includes(2)) ||
          (b.id === 5 && st.completedLevels.includes(4));
        b.crystal.position.y = b.baseY + Math.sin(elapsed * 2.4 + b.id) * 0.18;
        b.crystal.rotation.y = elapsed * 1.3;
        const cMat = b.crystal.material as THREE.MeshStandardMaterial;
        const rMat = b.ring.material as THREE.MeshStandardMaterial;
        if (isRestored) {
          cMat.color.setHex(0x32b8b5);
          cMat.emissive.setHex(0x32b8b5);
          rMat.color.setHex(0x32b8b5);
          rMat.emissive.setHex(0x32b8b5);
        } else if (isCompleted || isUnlocked) {
          cMat.color.setHex(0xf6bd68);
          cMat.emissive.setHex(0xf6bd68);
          rMat.color.setHex(0x55ddf2);
          rMat.emissive.setHex(0x55ddf2);
        } else {
          cMat.color.setHex(0x25466b);
          cMat.emissive.setHex(0x172d4b);
          rMat.color.setHex(0x25466b);
          rMat.emissive.setHex(0x172d4b);
        }
      });

      // ==================== HERO WALKING IN ACTIVE WORLD ====================
      let isLeadWalking = false;
      let isCompWalking = false;
      if (st.screen === 'island') {
        _moveDir.set(0, 0, 0);
        if (keys['KeyW'] || keys['ArrowUp']) _moveDir.z -= 1;
        if (keys['KeyS'] || keys['ArrowDown']) _moveDir.z += 1;
        if (keys['KeyA'] || keys['ArrowLeft']) _moveDir.x -= 1;
        if (keys['KeyD'] || keys['ArrowRight']) _moveDir.x += 1;

        if (_moveDir.lengthSq() > 0) {
          _moveDir.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), islandOrbitYaw);
          const nextX = leadRig.root.position.x + _moveDir.x * delta * 4.8;
          const nextZ = leadRig.root.position.z + _moveDir.z * delta * 4.8;
          if (Math.hypot(nextX - worldX, nextZ - worldZ) <= 14.3) {
            leadRig.root.position.x = nextX;
            leadRig.root.position.z = nextZ;
          }
          const targetRot = Math.atan2(_moveDir.x, _moveDir.z);
          leadRig.root.rotation.y = THREE.MathUtils.lerp(leadRig.root.rotation.y, targetRot, 0.22);
          isLeadWalking = true;
        } else if (walkTarget) {
          _moveDir.subVectors(walkTarget, leadRig.root.position);
          _moveDir.y = 0;
          if (_moveDir.length() > 0.22) {
            _moveDir.normalize();
            leadRig.root.position.addScaledVector(_moveDir, delta * 4.6);
            const targetRot = Math.atan2(_moveDir.x, _moveDir.z);
            leadRig.root.rotation.y = THREE.MathUtils.lerp(leadRig.root.rotation.y, targetRot, 0.18);
            isLeadWalking = true;
          } else {
            walkTarget = null;
          }
        }

        const sideOffsetX = Math.cos(leadRig.root.rotation.y) * 0.95 - Math.sin(leadRig.root.rotation.y) * 0.85;
        const sideOffsetZ = -Math.sin(leadRig.root.rotation.y) * 0.95 - Math.cos(leadRig.root.rotation.y) * 0.85;
        _companionGoal.set(
          leadRig.root.position.x + sideOffsetX,
          0,
          leadRig.root.position.z + sideOffsetZ
        );
        const compDist = compRig.root.position.distanceTo(_companionGoal);
        if (compDist > 0.25) {
          _moveDir.subVectors(_companionGoal, compRig.root.position).normalize();
          compRig.root.position.addScaledVector(_moveDir, Math.min(compDist, delta * 4.4));
          const cRot = Math.atan2(_moveDir.x, _moveDir.z);
          compRig.root.rotation.y = THREE.MathUtils.lerp(compRig.root.rotation.y, cRot, 0.18);
          isCompWalking = true;
        } else {
          compRig.root.rotation.y = THREE.MathUtils.lerp(compRig.root.rotation.y, leadRig.root.rotation.y, 0.1);
        }
      } else {
        walkTarget = null;
      }

      // ==================== FULL OUTCOME ANIMATIONS FOR ALL 7 CHAPTERS ====================
      const inOutcome = st.screen === 'consequence' || st.screen === 'mission';
      const beat = st.consequenceBeatIndex;

      // --- CHAPTER 1 (Lonely Friend Lina) ---
      const ch1Restored = st.restoredLevels.includes(1);
      const ch1Happy =
        (inOutcome && st.activeLevel === 1 && (st.selectedChoice === 'A' || st.selectedChoice === 'C')) ||
        (ch1Restored && !(inOutcome && st.activeLevel === 1 && st.selectedChoice === 'B'));
      const ch1WalkedPast = inOutcome && st.activeLevel === 1 && st.selectedChoice === 'B';

      const linaTargetX = ch1Happy ? (inOutcome && st.activeLevel === 1 && beat === 0 ? -8.4 : -6.3) : -9.0;
      const linaTargetZ = ch1Happy ? (inOutcome && st.activeLevel === 1 && beat === 0 ? 4.3 : 6.9) : 4.15;
      linaNpc.root.position.x = THREE.MathUtils.damp(linaNpc.root.position.x, linaTargetX, 3.8, delta);
      linaNpc.root.position.z = THREE.MathUtils.damp(linaNpc.root.position.z, linaTargetZ, 3.8, delta);
      linaNpc.mood = ch1Happy ? 'happy' : 'sad';
      mayaNpc.mood = ch1Happy ? (beat >= 1 || ch1Restored ? 'wave' : 'happy') : 'idle';
      kidBlueNpc.mood = ch1Happy ? 'happy' : 'idle';
      l1LanternFlames.forEach((fl) => {
        (fl.material as THREE.MeshStandardMaterial).emissiveIntensity = ch1Happy ? 2.1 : ch1WalkedPast ? 0.25 : 0.85;
      });
      fountainWaterMat.emissiveIntensity = ch1Happy ? 0.95 : ch1WalkedPast ? 0.25 : 0.6;

      // --- CHAPTER 2 (Broken Bridge) ---
      const ch2Restored = st.restoredLevels.includes(2);
      const ch2Happy =
        (inOutcome && st.activeLevel === 2 && st.selectedChoice === 'A') ||
        (ch2Restored && !(inOutcome && st.activeLevel === 2 && st.selectedChoice !== 'A'));
      const ch2TryAlone = inOutcome && st.activeLevel === 2 && st.selectedChoice === 'B';

      const bridgeTargetY = ch2Happy ? 0.25 : -1.6;
      samiNpc.root.position.x = THREE.MathUtils.damp(samiNpc.root.position.x, ch2Happy ? -0.95 : -1.55, 3.5, delta);
      samiNpc.root.position.z = THREE.MathUtils.damp(samiNpc.root.position.z, ch2Happy ? -6.3 : -5.8, 3.5, delta);
      noorNpc.root.position.x = THREE.MathUtils.damp(noorNpc.root.position.x, ch2Happy ? 0.95 : 1.45, 3.5, delta);
      noorNpc.root.position.z = THREE.MathUtils.damp(noorNpc.root.position.z, ch2Happy ? -6.3 : -5.9, 3.5, delta);
      tariqNpc.root.position.x = THREE.MathUtils.damp(tariqNpc.root.position.x, ch2Happy ? 1.45 : 1.75, 3.5, delta);
      samiNpc.mood = ch2Happy ? 'happy' : ch2TryAlone && beat >= 1 ? 'idle' : 'sad';
      noorNpc.mood = ch2Happy ? 'wave' : 'idle';
      tariqNpc.mood = ch2Happy ? 'happy' : 'idle';

      looseStones.forEach((stMesh, idx) => {
        const [hx, hy, hz] = looseStoneHomes[idx];
        if (ch2Happy) {
          const tx = idx === 0 ? -0.45 : idx === 1 ? 0 : 0.45;
          const ty = 0.46 + Math.sin(elapsed * 2 + idx) * 0.04;
          const tz = -8.85;
          stMesh.position.x = THREE.MathUtils.damp(stMesh.position.x, tx, 3.5, delta);
          stMesh.position.y = THREE.MathUtils.damp(stMesh.position.y, ty, 3.5, delta);
          stMesh.position.z = THREE.MathUtils.damp(stMesh.position.z, tz, 3.5, delta);
        } else if (ch2TryAlone && idx === 0 && beat === 0) {
          stMesh.position.y = hy + Math.abs(Math.sin(elapsed * 4.5)) * 0.35;
          stMesh.position.x = THREE.MathUtils.damp(stMesh.position.x, -0.3 + Math.sin(elapsed * 8) * 0.12, 5, delta);
        } else {
          stMesh.position.x = THREE.MathUtils.damp(stMesh.position.x, hx, 4, delta);
          stMesh.position.y = THREE.MathUtils.damp(stMesh.position.y, hy, 4, delta);
          stMesh.position.z = THREE.MathUtils.damp(stMesh.position.z, hz, 4, delta);
        }
      });

      if (envRefs.bridgeCenterStones) {
        envRefs.bridgeCenterStones.position.y = THREE.MathUtils.damp(
          envRefs.bridgeCenterStones.position.y,
          bridgeTargetY,
          4.5,
          delta
        );
      }

      // --- CHAPTER 3 (Unkind Words - Zaid & Elder Haleema) ---
      const ch3Restored = st.restoredLevels.includes(3);
      const ch3Happy =
        (inOutcome && st.activeLevel === 3 && st.selectedChoice === 'A') ||
        (ch3Restored && !(inOutcome && st.activeLevel === 3 && st.selectedChoice !== 'A'));
      const ch3Bad = inOutcome && st.activeLevel === 3 && !ch3Happy;

      const zaidFlameScale = ch3Happy ? 1.75 : ch3Bad ? 0.22 : 0.65;
      zaidNpc.mood = ch3Happy ? 'happy' : 'sad';
      elderNpc.mood = ch3Happy ? 'wave' : 'idle';
      elderNpc.root.position.x = THREE.MathUtils.damp(elderNpc.root.position.x, ch3Happy ? 8.35 : 9.8, 3.8, delta);
      elderNpc.root.position.z = THREE.MathUtils.damp(elderNpc.root.position.z, ch3Happy ? 4.4 : 3.6, 3.8, delta);
      teaser1Npc.root.position.x = THREE.MathUtils.damp(teaser1Npc.root.position.x, ch3Happy ? 5.6 : 6.2, 3.5, delta);
      teaser2Npc.root.position.x = THREE.MathUtils.damp(teaser2Npc.root.position.x, ch3Happy ? 6.6 : 7.1, 3.5, delta);
      teaser1Npc.mood = ch3Happy ? 'idle' : ch3Bad ? 'wave' : 'idle';
      teaser2Npc.mood = ch3Happy ? 'idle' : ch3Bad ? 'wave' : 'idle';

      if (envRefs.zaidLanternFlame) {
        const s = THREE.MathUtils.damp(envRefs.zaidLanternFlame.scale.x, zaidFlameScale, 5, delta);
        envRefs.zaidLanternFlame.scale.setScalar(s);
      }

      // --- CHAPTER 4 (Truth City: Swirling Rumor - Rami, Layla, Kareem) ---
      const ch4Restored = st.restoredLevels.includes(4);
      const ch4Happy =
        (inOutcome && st.activeLevel === 4 && st.selectedChoice === 'A') ||
        (ch4Restored && !(inOutcome && st.activeLevel === 4 && st.selectedChoice !== 'A'));
      const ch4RumorSpread = inOutcome && st.activeLevel === 4 && st.selectedChoice === 'B';

      ramiNpc.root.position.x = THREE.MathUtils.damp(ramiNpc.root.position.x, ch4Happy ? -4.1 : -5.3, 3.5, delta);
      ramiNpc.root.position.z = THREE.MathUtils.damp(ramiNpc.root.position.z, ch4Happy ? -4.9 : -5.1, 3.5, delta);
      laylaNpc.root.position.x = THREE.MathUtils.damp(laylaNpc.root.position.x, ch4Happy ? -2.7 : ch4RumorSpread ? -0.9 : -1.6, 3.5, delta);
      kareemNpc.root.position.x = THREE.MathUtils.damp(kareemNpc.root.position.x, ch4Happy ? -1.8 : ch4RumorSpread ? -0.2 : -0.9, 3.5, delta);
      ramiNpc.mood = ch4Happy ? 'happy' : 'sad';
      laylaNpc.mood = ch4Happy ? 'wave' : 'sad';
      kareemNpc.mood = ch4Happy ? 'happy' : 'sad';

      envRefs.rumorTablets.forEach((tab, idx) => {
        const targetScale = ch4Happy ? 0.001 : ch4RumorSpread ? 1.45 : 0.95;
        const s = THREE.MathUtils.damp(tab.scale.x, targetScale, 4.5, delta);
        tab.scale.setScalar(s);
        tab.visible = s > 0.03;
        tab.position.y = 2.05 + Math.sin(elapsed * 2.2 + idx) * 0.14;
        tab.rotation.y = Math.sin(elapsed * 0.9 + idx) * 0.25;
      });
      if (envRefs.archiveLedger) {
        const lTargetY = ch4Happy ? 1.65 : 1.05;
        const lScale = ch4Happy ? 1.35 : 0.85;
        envRefs.archiveLedger.position.y = THREE.MathUtils.damp(envRefs.archiveLedger.position.y, lTargetY, 4, delta);
        const s = THREE.MathUtils.damp(envRefs.archiveLedger.scale.x, lScale, 4, delta);
        envRefs.archiveLedger.scale.setScalar(s);
        envRefs.archiveLedger.rotation.y = elapsed * (ch4Happy ? 1.1 : 0.3);
      }
      envRefs.astrolabeRings.forEach((ring, idx) => {
        const astroSpeed = ch4Happy ? 1.15 : ch4RumorSpread ? 0.06 : 0.35;
        ring.rotation.x += delta * astroSpeed * (idx + 1) * 0.4;
        ring.rotation.y += delta * astroSpeed * 0.5;
      });

      // --- CHAPTER 5 (Truth City: Mysterious Message - Hana, Inspector Nabil) ---
      const ch5Restored = st.restoredLevels.includes(5);
      const ch5Happy =
        (inOutcome && st.activeLevel === 5 && st.selectedChoice === 'A') ||
        (ch5Restored && !(inOutcome && st.activeLevel === 5 && st.selectedChoice !== 'A'));
      const ch5Risky = inOutcome && st.activeLevel === 5 && st.selectedChoice === 'B';

      hanaNpc.root.position.x = THREE.MathUtils.damp(hanaNpc.root.position.x, ch5Happy ? 6.9 : 5.2, 3.5, delta);
      hanaNpc.root.position.z = THREE.MathUtils.damp(hanaNpc.root.position.z, ch5Happy ? 4.1 : 4.9, 3.5, delta);
      hanaNpc.mood = ch5Happy ? 'happy' : ch5Risky ? 'sad' : 'idle';
      nabilNpc.mood = ch5Happy ? 'wave' : ch5Risky ? 'sad' : 'idle';
      if (envRefs.mysteryScroll) {
        const msTarget = ch5Happy ? 0.001 : ch5Risky ? 1.45 : 0.95;
        const s = THREE.MathUtils.damp(envRefs.mysteryScroll.scale.x, msTarget, 4.5, delta);
        envRefs.mysteryScroll.scale.setScalar(s);
        envRefs.mysteryScroll.visible = s > 0.03;
        envRefs.mysteryScroll.position.y = 1.25 + Math.sin(elapsed * 3) * 0.12;
      }
      if (envRefs.truthShield) {
        const tsTarget = ch5Happy ? 1.15 : 0.001;
        const s = THREE.MathUtils.damp(envRefs.truthShield.scale.x, tsTarget, 4.5, delta);
        envRefs.truthShield.scale.setScalar(s);
        envRefs.truthShield.visible = s > 0.03;
        envRefs.truthShield.rotation.y = elapsed * 0.9;
      }

      // --- CHAPTER 6 (Choice Kingdom: Divided Path - Joud & Faris) ---
      const ch6Restored = st.restoredLevels.includes(6);
      const ch6Happy =
        (inOutcome && st.activeLevel === 6 && st.selectedChoice === 'A') ||
        (ch6Restored && !(inOutcome && st.activeLevel === 6 && st.selectedChoice !== 'A'));
      const ch6Side = inOutcome && st.activeLevel === 6 && !ch6Happy;

      joudNpc.root.position.x = THREE.MathUtils.damp(joudNpc.root.position.x, ch6Happy ? -4.85 : -5.6, 3.5, delta);
      joudNpc.root.rotation.y = THREE.MathUtils.lerp(
        joudNpc.root.rotation.y,
        ch6Happy ? 0.55 : -2.2,
        0.12
      );
      farisNpc.root.position.x = THREE.MathUtils.damp(
        farisNpc.root.position.x,
        ch6Happy ? -3.55 : ch6Side ? -0.9 : -2.7,
        3.5,
        delta
      );
      farisNpc.root.position.z = THREE.MathUtils.damp(
        farisNpc.root.position.z,
        ch6Happy ? 3.7 : ch6Side ? 1.4 : 3.7,
        3.5,
        delta
      );
      farisNpc.root.rotation.y = THREE.MathUtils.lerp(
        farisNpc.root.rotation.y,
        ch6Happy ? -0.55 : 2.1,
        0.12
      );
      joudNpc.mood = ch6Happy ? 'happy' : 'sad';
      farisNpc.mood = ch6Happy ? 'wave' : 'sad';

      // --- CHAPTER 7 (Choice Kingdom: Great Canopy Treehouse - Malak, Tarek, Branch, Sprouts) ---
      const ch7Restored = st.restoredLevels.includes(7);
      const ch7Happy =
        (inOutcome && st.activeLevel === 7 && st.selectedChoice === 'A') ||
        (ch7Restored && !(inOutcome && st.activeLevel === 7 && st.selectedChoice !== 'A'));

      malakNpc.root.position.x = THREE.MathUtils.damp(malakNpc.root.position.x, ch7Happy ? 2.8 : 2.1, 3.5, delta);
      tarekNpc.root.position.x = THREE.MathUtils.damp(tarekNpc.root.position.x, ch7Happy ? 4.4 : 5.3, 3.5, delta);
      malakNpc.mood = ch7Happy ? 'wave' : 'sad';
      tarekNpc.mood = ch7Happy ? 'happy' : 'idle';

      if (envRefs.fallenBranch) {
        envRefs.fallenBranch.position.x = THREE.MathUtils.damp(
          envRefs.fallenBranch.position.x,
          ch7Happy ? 7.8 : 2.4,
          3.5,
          delta
        );
        envRefs.fallenBranch.position.z = THREE.MathUtils.damp(
          envRefs.fallenBranch.position.z,
          ch7Happy ? -9.5 : -7.2,
          3.5,
          delta
        );
      }
      envRefs.forestSprouts.forEach((sp, idx) => {
        const spTarget = ch7Happy && (!inOutcome || st.activeLevel !== 7 || beat >= 1 || ch7Restored) ? 1.15 : 0.001;
        const s = THREE.MathUtils.damp(sp.scale.x, spTarget, 4.2, delta);
        sp.scale.setScalar(s);
        sp.visible = s > 0.03;
        sp.rotation.y = elapsed * 0.4 + idx;
      });
      envRefs.canopyWindows.forEach((win) => {
        (win.material as THREE.MeshStandardMaterial).emissiveIntensity = ch7Happy ? 1.85 : 0.45;
      });

      // ==================== HERO DUO STAGING IN STORY / CONSEQUENCE / MISSION ====================
      leadRig.mood = isLeadWalking ? 'walk' : isCelebratingMission ? 'wave' : 'idle';
      compRig.mood = isCompWalking ? 'walk' : isCelebratingMission ? 'happy' : 'idle';

      if (st.screen === 'story' || st.screen === 'consequence' || st.screen === 'mission') {
        if (st.activeLevel === 1) {
          if (ch1WalkedPast) {
            leadRig.root.position.set(-4.1, 0, 1.9);
            leadRig.root.rotation.y = 2.6;
            compRig.root.position.set(-3.3, 0, 2.2);
            compRig.root.rotation.y = 2.5;
            leadRig.mood = 'sad';
            compRig.mood = 'sad';
          } else if (inOutcome && st.activeLevel === 1 && beat === 0 && ch1Happy) {
            leadRig.root.position.set(-7.9, 0, 4.4);
            leadRig.root.rotation.y = -1.2;
            compRig.root.position.set(-8.0, 0, 3.45);
            compRig.root.rotation.y = -0.5;
            leadRig.mood = 'wave';
            compRig.mood = 'happy';
          } else if (inOutcome && st.activeLevel === 1 && ch1Happy) {
            leadRig.root.position.set(-7.1, 0, 6.2);
            leadRig.root.rotation.y = 0.6;
            compRig.root.position.set(-5.6, 0, 5.4);
            compRig.root.rotation.y = 0.1;
            leadRig.mood = 'wave';
            compRig.mood = 'happy';
          } else {
            leadRig.root.position.set(-7.6, 0, 4.4);
            leadRig.root.rotation.y = -0.65;
            compRig.root.position.set(-6.55, 0, 4.15);
            compRig.root.rotation.y = -0.85;
          }
        } else if (st.activeLevel === 2) {
          if (inOutcome && st.selectedChoice === 'C') {
            leadRig.root.position.set(-3.2, 0, -5.8);
            leadRig.root.rotation.y = -1.8;
            compRig.root.position.set(-2.5, 0, -5.2);
            compRig.root.rotation.y = -1.8;
            leadRig.mood = 'sad';
            compRig.mood = 'sad';
          } else {
            leadRig.root.position.set(-0.45, 0, -5.0);
            leadRig.root.rotation.y = Math.PI;
            compRig.root.position.set(0.6, 0, -5.15);
            compRig.root.rotation.y = Math.PI - 0.2;
            if (ch2Happy && inOutcome) {
              leadRig.mood = 'wave';
              compRig.mood = 'happy';
            }
          }
        } else if (st.activeLevel === 3) {
          if (inOutcome && st.selectedChoice === 'C') {
            leadRig.root.position.set(4.5, 0, 5.8);
            leadRig.root.rotation.y = -2.0;
            compRig.root.position.set(5.2, 0, 6.2);
            compRig.root.rotation.y = -2.1;
            leadRig.mood = 'sad';
            compRig.mood = 'sad';
          } else {
            leadRig.root.position.set(7.7, 0, 5.4);
            leadRig.root.rotation.y = -2.6;
            compRig.root.position.set(8.65, 0, 5.2);
            compRig.root.rotation.y = -2.85;
            if (ch3Happy && inOutcome) {
              leadRig.mood = 'wave';
              compRig.mood = 'happy';
            } else if (ch3Bad) {
              leadRig.mood = 'sad';
              compRig.mood = 'sad';
            }
          }
        } else if (st.activeLevel === 4) {
          const cx = WORLD_CENTERS[2][0];
          const cz = WORLD_CENTERS[2][2];
          if (inOutcome && st.selectedChoice === 'C') {
            leadRig.root.position.set(cx - 0.6, 0, cz - 1.5);
            leadRig.root.rotation.y = 0.2;
            compRig.root.position.set(cx + 0.3, 0, cz - 1.4);
            compRig.root.rotation.y = -0.2;
            leadRig.mood = 'sad';
            compRig.mood = 'sad';
          } else {
            leadRig.root.position.set(cx - 3.6, 0, cz - 3.8);
            leadRig.root.rotation.y = Math.PI - 0.3;
            compRig.root.position.set(cx - 2.6, 0, cz - 3.6);
            compRig.root.rotation.y = Math.PI + 0.3;
            if (ch4Happy && inOutcome) {
              leadRig.mood = 'wave';
              compRig.mood = 'happy';
            }
          }
        } else if (st.activeLevel === 5) {
          const cx = WORLD_CENTERS[2][0];
          const cz = WORLD_CENTERS[2][2];
          leadRig.root.position.set(cx + 5.7, 0, cz + 3.6);
          leadRig.root.rotation.y = 0.7;
          compRig.root.position.set(cx + 6.6, 0, cz + 3.2);
          compRig.root.rotation.y = 0.4;
          if (ch5Happy && inOutcome) {
            leadRig.mood = 'wave';
            compRig.mood = 'happy';
          } else if (ch5Risky) {
            leadRig.mood = 'sad';
            compRig.mood = 'sad';
          }
        } else if (st.activeLevel === 6) {
          const cx = WORLD_CENTERS[3][0];
          const cz = WORLD_CENTERS[3][2];
          leadRig.root.position.set(cx - 4.5, 0, cz + 4.9);
          leadRig.root.rotation.y = Math.PI;
          compRig.root.position.set(cx - 3.5, 0, cz + 5.0);
          compRig.root.rotation.y = Math.PI;
          if (ch6Happy && inOutcome) {
            leadRig.mood = 'wave';
            compRig.mood = 'happy';
          } else if (ch6Side) {
            leadRig.mood = 'sad';
            compRig.mood = 'sad';
          }
        } else if (st.activeLevel === 7) {
          const cx = WORLD_CENTERS[3][0];
          const cz = WORLD_CENTERS[3][2];
          if (inOutcome && !ch7Happy) {
            leadRig.root.position.set(cx + 1.0, 0, cz - 1.5);
            leadRig.root.rotation.y = 0.2;
            compRig.root.position.set(cx + 1.9, 0, cz - 1.3);
            compRig.root.rotation.y = -0.2;
            leadRig.mood = 'sad';
            compRig.mood = 'sad';
          } else {
            leadRig.root.position.set(cx + 3.0, 0, cz - 3.7);
            leadRig.root.rotation.y = Math.PI;
            compRig.root.position.set(cx + 4.1, 0, cz - 3.5);
            compRig.root.rotation.y = Math.PI - 0.2;
            if (ch7Happy && inOutcome) {
              leadRig.mood = 'wave';
              compRig.mood = 'happy';
            }
          }
        }
      }

      if (st.screen === 'character') {
        stageAlma.root.rotation.y = charStageSpin;
        stageYasser.root.rotation.y = charStageSpin;
        stageAlma.mood = st.selectedCharacter === 'alma' ? 'wave' : 'idle';
        stageYasser.mood = st.selectedCharacter === 'yasser' ? 'wave' : 'idle';
        const almaTargetZ = st.selectedCharacter === 'alma' ? 0.85 : 0.1;
        const yasserTargetZ = st.selectedCharacter === 'yasser' ? 0.85 : 0.1;
        stageAlma.root.position.z = THREE.MathUtils.damp(stageAlma.root.position.z, almaTargetZ, 6, delta);
        stageYasser.root.position.z = THREE.MathUtils.damp(stageYasser.root.position.z, yasserTargetZ, 6, delta);
        almaPedestal.position.z = stageAlma.root.position.z;
        almaRing.position.z = stageAlma.root.position.z;
        yasserPedestal.position.z = stageYasser.root.position.z;
        yasserRing.position.z = stageYasser.root.position.z;
      }

      welcomeAlma.mood = 'idle';
      welcomeYasser.mood = 'idle';
      [
        welcomeAlma,
        welcomeYasser,
        stageAlma,
        stageYasser,
        leadRig,
        compRig,
        linaNpc,
        mayaNpc,
        kidBlueNpc,
        samiNpc,
        noorNpc,
        tariqNpc,
        zaidNpc,
        teaser1Npc,
        teaser2Npc,
        elderNpc,
        ramiNpc,
        laylaNpc,
        kareemNpc,
        hanaNpc,
        nabilNpc,
        joudNpc,
        farisNpc,
        malakNpc,
        tarekNpc,
      ].forEach((rig, idx) => animateCharacterRig(rig, elapsed + idx * 0.27, delta));

      // ==================== CINEMATIC CAMERA CHOREOGRAPHY ====================
      if (st.screen === 'welcome') {
        _camGoal.set(Math.sin(elapsed * 0.25) * 0.7, 2.35, -53.2);
        _lookGoal.set(0, 1.85, -62.5);
      } else if (st.screen === 'character') {
        _camGoal.set(60, 1.85, 5.6);
        _lookGoal.set(60, 1.15, 0.2);
      } else if (st.screen === 'island') {
        const camDist = 11.8;
        _camGoal.set(
          leadRig.root.position.x + Math.sin(islandOrbitYaw) * camDist,
          8.4,
          leadRig.root.position.z + Math.cos(islandOrbitYaw) * camDist
        );
        _lookGoal.set(leadRig.root.position.x, 1.0, leadRig.root.position.z);
      } else if (st.screen === 'story' || st.screen === 'consequence' || st.screen === 'mission') {
        const focus = st.screen === 'mission' ? 'wide' : st.cameraFocus;
        if (st.activeLevel === 1) {
          if (focus === 'npc') {
            _camGoal.set(-3.8, 2.25, 8.2);
            _lookGoal.set(linaNpc.root.position.x, 1.0, linaNpc.root.position.z);
          } else if (focus === 'lead') {
            _camGoal.set(-4.6, 2.05, 5.2);
            _lookGoal.set(-7.1, 1.05, 4.3);
          } else {
            _camGoal.set(-2.6, 2.65, 8.6);
            _lookGoal.set(-7.0, 1.05, 5.2);
          }
        } else if (st.activeLevel === 2) {
          if (focus === 'prop') {
            _camGoal.set(2.9, 2.45, -4.6);
            _lookGoal.set(0, 0.65, -8.85);
          } else if (focus === 'npc') {
            _camGoal.set(0.1, 2.05, -2.5);
            _lookGoal.set(0, 1.05, -6.1);
          } else {
            _camGoal.set(0.4, 3.0, -1.4);
            _lookGoal.set(0, 1.0, -7.8);
          }
        } else if (st.activeLevel === 3) {
          if (focus === 'npc') {
            _camGoal.set(5.4, 2.05, 6.7);
            _lookGoal.set(7.6, 1.05, 4.5);
          } else if (focus === 'lead') {
            _camGoal.set(5.8, 2.0, 7.5);
            _lookGoal.set(8.1, 1.05, 5.3);
          } else {
            _camGoal.set(4.5, 2.65, 7.8);
            _lookGoal.set(8.0, 1.1, 3.6);
          }
        } else if (st.activeLevel === 4) {
          const cx = WORLD_CENTERS[2][0];
          const cz = WORLD_CENTERS[2][2];
          if (focus === 'npc') {
            _camGoal.set(cx - 1.5, 2.2, cz - 1.2);
            _lookGoal.set(cx - 4.0, 1.1, cz - 4.9);
          } else if (focus === 'prop') {
            _camGoal.set(cx - 0.5, 2.2, cz - 0.8);
            _lookGoal.set(cx - 3.2, 1.35, cz - 4.2);
          } else {
            _camGoal.set(cx + 1.4, 2.8, cz + 2.2);
            _lookGoal.set(cx - 2.6, 1.2, cz - 4.8);
          }
        } else if (st.activeLevel === 5) {
          const cx = WORLD_CENTERS[2][0];
          const cz = WORLD_CENTERS[2][2];
          if (focus === 'prop') {
            _camGoal.set(cx + 3.4, 2.1, cz + 7.2);
            _lookGoal.set(cx + 6.4, 1.15, cz + 4.7);
          } else if (focus === 'npc') {
            _camGoal.set(cx + 3.5, 2.2, cz + 6.4);
            _lookGoal.set(cx + 7.2, 1.1, cz + 3.8);
          } else {
            _camGoal.set(cx + 2.0, 2.6, cz + 7.8);
            _lookGoal.set(cx + 6.5, 1.05, cz + 4.2);
          }
        } else if (st.activeLevel === 6) {
          const cx = WORLD_CENTERS[3][0];
          const cz = WORLD_CENTERS[3][2];
          if (focus === 'npc') {
            _camGoal.set(cx - 1.2, 2.1, cz + 7.4);
            _lookGoal.set(cx - 4.2, 1.0, cz + 3.6);
          } else {
            _camGoal.set(cx - 0.4, 2.6, cz + 8.6);
            _lookGoal.set(cx - 4.2, 1.1, cz + 3.7);
          }
        } else {
          const cx = WORLD_CENTERS[3][0];
          const cz = WORLD_CENTERS[3][2];
          if (focus === 'prop') {
            _camGoal.set(cx - 0.2, 2.4, cz - 1.5);
            _lookGoal.set(cx + 2.8, 0.7, cz - 6.8);
          } else if (focus === 'npc') {
            _camGoal.set(cx + 0.5, 2.2, cz - 0.8);
            _lookGoal.set(cx + 3.2, 1.05, cz - 4.8);
          } else {
            _camGoal.set(cx - 0.8, 2.9, cz + 0.8);
            _lookGoal.set(cx + 3.8, 1.35, cz - 5.6);
          }
        }
      } else {
        const angle = elapsed * 0.12;
        _camGoal.set(worldX + Math.sin(angle) * 23, 11.5, worldZ + Math.cos(angle) * 23);
        _lookGoal.set(worldX, 1.2, worldZ);
      }

      camera.position.x = THREE.MathUtils.damp(camera.position.x, _camGoal.x, 4.5, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _camGoal.y, 4.5, delta);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _camGoal.z, 4.5, delta);

      _currentLook.x = THREE.MathUtils.damp(_currentLook.x, _lookGoal.x, 5.2, delta);
      _currentLook.y = THREE.MathUtils.damp(_currentLook.y, _lookGoal.y, 5.2, delta);
      _currentLook.z = THREE.MathUtils.damp(_currentLook.z, _lookGoal.z, 5.2, delta);
      camera.lookAt(_currentLook);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material.dispose();
          }
        }
      });
      grassTex.dispose();
      stoneTex.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFallback) {
    return (
      <div className="fixed inset-0 z-0 overflow-hidden bg-[#101F38]">
        <img
          src="/assets/aistudio/Enter_AWALIM_3000ce5b.jpg"
          alt="AWALIM magical fantasy portals"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101F38] via-[#101F38]/55 to-[#101F38]/80" />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-0 h-full w-full cursor-grab active:cursor-grabbing"
      aria-label="AWALIM 3D Fantasy World Viewport"
    />
  );
};
