import * as THREE from 'three';

export interface AnimatedEnvRefs {
  portalRings: THREE.Mesh[];
  portalCore: THREE.Mesh | null;
  waterfalls: THREE.Mesh[];
  lanternFlames: THREE.Mesh[];
  wisps: { group: THREE.Group; basePos: THREE.Vector3; phase: number }[];
  petals: THREE.Points | null;
  goldParticles: THREE.Points | null;
  floatingIslands: { group: THREE.Group; baseY: number; phase: number }[];
  beacons: { id: number; worldId: number; ring: THREE.Mesh; crystal: THREE.Mesh; baseY: number }[];
  bridgeCenterStones: THREE.Group | null;
  zaidLanternFlame: THREE.Mesh | null;
  astrolabeRings: THREE.Mesh[];
  rumorTablets: THREE.Group[];
  archiveLedger: THREE.Group | null;
  truthShield: THREE.Mesh | null;
  mysteryScroll: THREE.Group | null;
  fallenBranch: THREE.Group | null;
  forestSprouts: THREE.Group[];
  canopyWindows: THREE.Mesh[];
}

export function createGrassTexture(renderer: THREE.WebGLRenderer): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#1e4a52';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 900; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = 2 + Math.random() * 6;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(50, 184, 181, 0.22)' : 'rgba(23, 45, 75, 0.28)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return tex;
}

export function createStoneTexture(renderer: THREE.WebGLRenderer): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#25466B';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(16, 31, 56, 0.55)';
  ctx.lineWidth = 3;
  for (let row = 0; row < 4; row++) {
    const y = row * 64;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
    const offset = row % 2 === 0 ? 0 : 32;
    for (let col = 0; col < 4; col++) {
      const x = (col * 64 + offset) % 256;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 64);
      ctx.stroke();
    }
  }

  for (let i = 0; i < 300; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(85, 221, 242, 0.08)' : 'rgba(255, 240, 216, 0.06)';
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 4, 4);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return tex;
}

export function createCherryBlossomTree(scale = 1): THREE.Group {
  const tree = new THREE.Group();
  tree.scale.setScalar(scale);

  const barkMat = new THREE.MeshStandardMaterial({ color: 0x4b3328, roughness: 0.9, metalness: 0.02 });
  const blossomMat1 = new THREE.MeshStandardMaterial({
    color: 0xe78cb5,
    roughness: 0.65,
    emissive: 0xe78cb5,
    emissiveIntensity: 0.12,
  });
  const blossomMat2 = new THREE.MeshStandardMaterial({
    color: 0xf4b6d2,
    roughness: 0.6,
    emissive: 0xe78cb5,
    emissiveIntensity: 0.08,
  });

  // Curved trunk + branches
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, 1.9, 10), barkMat);
  trunk.position.y = 0.95;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  tree.add(trunk);

  const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.16, 1.1, 8), barkMat);
  b1.position.set(-0.35, 1.85, 0.1);
  b1.rotation.z = 0.65;
  b1.castShadow = true;
  tree.add(b1);

  const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.15, 1.0, 8), barkMat);
  b2.position.set(0.36, 1.8, -0.12);
  b2.rotation.z = -0.6;
  b2.castShadow = true;
  tree.add(b2);

  // Layered blossom canopies
  const puffs: [number, number, number, number, boolean][] = [
    [0, 2.55, 0, 0.95, true],
    [-0.75, 2.25, 0.2, 0.72, false],
    [0.75, 2.2, -0.18, 0.75, true],
    [0.15, 2.35, 0.65, 0.68, false],
    [-0.2, 2.35, -0.62, 0.7, true],
    [0, 3.05, 0.05, 0.65, false],
  ];
  puffs.forEach(([x, y, z, r, alt]) => {
    const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 2), alt ? blossomMat1 : blossomMat2);
    puff.position.set(x, y, z);
    puff.scale.set(1.1, 0.85, 1.1);
    puff.castShadow = true;
    puff.receiveShadow = true;
    tree.add(puff);
  });

  return tree;
}

export function createLanternPost(
  lanternFlames: THREE.Mesh[],
  withPointLight = false,
  height = 1.9
): THREE.Group {
  const post = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x3b2a22, roughness: 0.82 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd9a05b, roughness: 0.35, metalness: 0.7 });
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0xf6bd68,
    emissive: 0xf6bd68,
    emissiveIntensity: 1.6,
    roughness: 0.2,
  });

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, height, 8), woodMat);
  pole.position.y = height / 2;
  pole.castShadow = true;
  post.add(pole);

  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.06), woodMat);
  arm.position.set(0.18, height - 0.08, 0);
  post.add(arm);

  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.14, 6), brassMat);
  cap.position.set(0.36, height - 0.18, 0);
  post.add(cap);

  const flame = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.08, 0.22, 6), glowMat);
  flame.position.set(0.36, height - 0.34, 0);
  post.add(flame);
  lanternFlames.push(flame);

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.05, 6), brassMat);
  base.position.set(0.36, height - 0.46, 0);
  post.add(base);

  if (withPointLight) {
    const light = new THREE.PointLight(0xf6bd68, 2.2, 7.5, 1.6);
    light.position.set(0.36, height - 0.34, 0);
    post.add(light);
  }

  return post;
}

export function createCozyCottage(scale = 1): THREE.Group {
  const house = new THREE.Group();
  house.scale.setScalar(scale);

  const wallMat = new THREE.MeshStandardMaterial({ color: 0xfff0d8, roughness: 0.78 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x4b3328, roughness: 0.8 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x9c78d3, roughness: 0.6, metalness: 0.08 });
  const windowGlow = new THREE.MeshStandardMaterial({
    color: 0xf6bd68,
    emissive: 0xf6bd68,
    emissiveIntensity: 1.2,
    roughness: 0.2,
  });

  // Base stone plinth
  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(1.35, 1.45, 0.3, 8),
    new THREE.MeshStandardMaterial({ color: 0x25466b, roughness: 0.85 })
  );
  plinth.position.y = 0.15;
  plinth.receiveShadow = true;
  house.add(plinth);

  // Cottage body
  const walls = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.22, 1.35, 8), wallMat);
  walls.position.y = 0.95;
  walls.castShadow = true;
  walls.receiveShadow = true;
  house.add(walls);

  // Steep fantasy roof
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.58, 1.25, 8), roofMat);
  roof.position.y = 2.2;
  roof.castShadow = true;
  house.add(roof);

  // Chimney
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.85, 0.28), trimMat);
  chimney.position.set(0.55, 2.25, -0.35);
  house.add(chimney);

  // Door
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.78, 0.12), trimMat);
  door.position.set(0, 0.68, 1.16);
  house.add(door);

  // Glowing round windows
  [-0.78, 0.78].forEach((wx) => {
    const win = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 12), windowGlow);
    win.rotation.x = Math.PI / 2;
    win.rotation.z = wx < 0 ? 0.5 : -0.5;
    win.position.set(wx, 1.05, 0.88);
    house.add(win);
  });

  return house;
}

export function createFlowerPatch(colorHex: number): THREE.Group {
  const patch = new THREE.Group();
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x32b8b5, roughness: 0.8 });
  const petalMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.22,
    roughness: 0.4,
  });

  for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * Math.PI * 2 + Math.random() * 0.5;
    const dist = 0.12 + Math.random() * 0.15;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.18, 6), stemMat);
    stem.position.set(Math.cos(angle) * dist, 0.09, Math.sin(angle) * dist);
    patch.add(stem);

    const bloom = new THREE.Mesh(new THREE.DodecahedronGeometry(0.07, 0), petalMat);
    bloom.position.set(stem.position.x, 0.2, stem.position.z);
    patch.add(bloom);
  }
  return patch;
}

export function createWispCreature(colorHex: number): THREE.Group {
  const wisp = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.85,
    roughness: 0.25,
  });

  const core = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), bodyMat);
  wisp.add(core);

  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x101f38 });
  [-0.045, 0.045].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), eyeMat);
    eye.position.set(ex, 0.02, 0.12);
    wisp.add(eye);
  });

  const earMat = new THREE.MeshStandardMaterial({ color: 0xfff0d8, emissive: colorHex, emissiveIntensity: 0.4 });
  [-0.09, 0.09].forEach((sx) => {
    const wing = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.14, 6), earMat);
    wing.position.set(sx * 1.4, 0.08, -0.04);
    wing.rotation.z = sx < 0 ? 0.9 : -0.9;
    wisp.add(wing);
  });

  return wisp;
}

export function createMagicParticles(count: number, radius: number, yMin: number, yMax: number, colorHex: number, size: number) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = Math.sqrt(Math.random()) * radius;
    const theta = Math.random() * Math.PI * 2;
    positions[i * 3] = Math.cos(theta) * r;
    positions[i * 3 + 1] = yMin + Math.random() * (yMax - yMin);
    positions[i * 3 + 2] = Math.sin(theta) * r;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: colorHex,
    size,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
  });
  return new THREE.Points(geo, mat);
}

export function createFloatingIslandBase(
  radius: number,
  height: number,
  grassTex: THREE.Texture,
  stoneTex: THREE.Texture
): THREE.Group {
  const group = new THREE.Group();

  // Top grass cap (top surface at y = 0)
  const grassMat = new THREE.MeshStandardMaterial({
    map: grassTex,
    color: 0x3b8c8e,
    roughness: 0.85,
    metalness: 0.02,
  });
  const topCap = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.96, 0.45, 28), grassMat);
  topCap.position.y = -0.225;
  topCap.receiveShadow = true;
  group.add(topCap);

  // Tapered rocky underside
  const rockMat = new THREE.MeshStandardMaterial({
    map: stoneTex,
    color: 0x25466b,
    roughness: 0.92,
    metalness: 0.05,
  });
  const rockUnder = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.95, height, 14), rockMat);
  rockUnder.rotation.x = Math.PI;
  rockUnder.position.y = -0.45 - height / 2;
  rockUnder.receiveShadow = true;
  group.add(rockUnder);

  return group;
}

export function createPortalArchway(
  portalRings: THREE.Mesh[],
  stoneTex: THREE.Texture
): { group: THREE.Group; core: THREE.Mesh } {
  const portal = new THREE.Group();

  const stoneMat = new THREE.MeshStandardMaterial({
    map: stoneTex,
    color: 0x2d5078,
    roughness: 0.8,
    metalness: 0.1,
  });

  // Stone archway torus
  const arch = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.24, 14, 36, Math.PI * 1.28), stoneMat);
  arch.rotation.z = -Math.PI * 0.14;
  arch.position.y = 2.05;
  arch.castShadow = true;
  portal.add(arch);

  // Glowing aqua & lavender magic rings
  const aquaRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.88, 0.06, 10, 48),
    new THREE.MeshStandardMaterial({
      color: 0x55ddf2,
      emissive: 0x55ddf2,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    })
  );
  aquaRing.position.y = 2.05;
  portal.add(aquaRing);
  portalRings.push(aquaRing);

  const lavRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.74, 0.045, 10, 48),
    new THREE.MeshStandardMaterial({
      color: 0x9c78d3,
      emissive: 0x9c78d3,
      emissiveIntensity: 1.4,
      roughness: 0.2,
    })
  );
  lavRing.position.y = 2.05;
  portal.add(lavRing);
  portalRings.push(lavRing);

  // Shimmering portal core disc
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x55ddf2,
    emissive: 0x9c78d3,
    emissiveIntensity: 0.95,
    transparent: true,
    opacity: 0.62,
    side: THREE.DoubleSide,
    roughness: 0.15,
  });
  const core = new THREE.Mesh(new THREE.CircleGeometry(1.72, 36), coreMat);
  core.position.y = 2.05;
  portal.add(core);

  // Portal pedestal stones
  const step = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.9, 0.24, 16), stoneMat);
  step.position.y = 0.12;
  step.receiveShadow = true;
  portal.add(step);

  const portalLight = new THREE.PointLight(0x55ddf2, 4.5, 12, 1.4);
  portalLight.position.set(0, 2.1, 0.8);
  portal.add(portalLight);

  return { group: portal, core };
}

export function createLibraryTower(scale = 1, stoneTex?: THREE.Texture): THREE.Group {
  const tower = new THREE.Group();
  tower.scale.setScalar(scale);

  const stoneMat = new THREE.MeshStandardMaterial({
    map: stoneTex,
    color: 0x25466b,
    roughness: 0.82,
    metalness: 0.08,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x9c78d3,
    roughness: 0.55,
    metalness: 0.15,
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0xf6bd68,
    emissive: 0xf6bd68,
    emissiveIntensity: 1.2,
    roughness: 0.25,
  });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.35, 0.5, 10), stoneMat);
  base.position.y = 0.25;
  base.receiveShadow = true;
  tower.add(base);

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 1.08, 3.6, 10), stoneMat);
  body.position.y = 2.3;
  body.castShadow = true;
  body.receiveShadow = true;
  tower.add(body);

  const spire = new THREE.Mesh(new THREE.ConeGeometry(1.22, 1.85, 10), trimMat);
  spire.position.y = 5.0;
  spire.castShadow = true;
  tower.add(spire);

  // Glowing library windows
  [1.45, 2.75].forEach((wy) => {
    [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].forEach((ang) => {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.5, 0.08), glowMat);
      win.position.set(Math.sin(ang) * 0.98, wy, Math.cos(ang) * 0.98);
      win.rotation.y = ang;
      tower.add(win);
    });
  });

  return tower;
}

export function createAstrolabe(ringsOut: THREE.Mesh[]): THREE.Group {
  const astro = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf6bd68,
    emissive: 0xf6bd68,
    emissiveIntensity: 0.55,
    roughness: 0.3,
    metalness: 0.7,
  });

  const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.045, 10, 32), goldMat);
  const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.04, 10, 28), goldMat);
  r2.rotation.x = Math.PI / 3;
  const r3 = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.035, 10, 24), goldMat);
  r3.rotation.y = Math.PI / 3;

  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 14, 12),
    new THREE.MeshStandardMaterial({
      color: 0x55ddf2,
      emissive: 0x55ddf2,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    })
  );

  astro.add(r1, r2, r3, core);
  ringsOut.push(r1, r2, r3);
  return astro;
}

export function createRumorTablet(colorHex = 0x9c78d3): THREE.Group {
  const tablet = new THREE.Group();
  const frameMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.95,
    transparent: true,
    opacity: 0.78,
    roughness: 0.2,
  });
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.56, 0.04), frameMat);
  tablet.add(screen);

  const bar = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.08, 0.055),
    new THREE.MeshBasicMaterial({ color: 0xfff0d8 })
  );
  bar.position.y = 0.12;
  tablet.add(bar);

  const bar2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.07, 0.055),
    new THREE.MeshBasicMaterial({ color: 0xf6bd68 })
  );
  bar2.position.y = -0.06;
  tablet.add(bar2);

  return tablet;
}

export function createTruthShield(): THREE.Mesh {
  return new THREE.Mesh(
    new THREE.SphereGeometry(1.35, 22, 16),
    new THREE.MeshStandardMaterial({
      color: 0x55ddf2,
      emissive: 0x32b8b5,
      emissiveIntensity: 0.7,
      transparent: true,
      opacity: 0.28,
      roughness: 0.15,
      side: THREE.DoubleSide,
    })
  );
}

export function createGreatCanopyTree(windowsOut: THREE.Mesh[]): THREE.Group {
  const group = new THREE.Group();
  const barkMat = new THREE.MeshStandardMaterial({ color: 0x4b3328, roughness: 0.9 });
  const leafGoldMat = new THREE.MeshStandardMaterial({
    color: 0x32b8b5,
    emissive: 0xf6bd68,
    emissiveIntensity: 0.14,
    roughness: 0.65,
  });
  const leafWarmMat = new THREE.MeshStandardMaterial({
    color: 0xf6bd68,
    emissive: 0xf6bd68,
    emissiveIntensity: 0.18,
    roughness: 0.6,
  });

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.35, 4.6, 14), barkMat);
  trunk.position.y = 2.3;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  group.add(trunk);

  // Treehouse balcony & doorway built into trunk
  const balcony = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 0.18, 12), barkMat);
  balcony.position.y = 2.6;
  group.add(balcony);

  const winPositions: [number, number, number, number][] = [
    [0, 1.3, 1.15, 0],
    [-0.9, 3.1, 0.9, -0.7],
    [0.9, 3.1, 0.9, 0.7],
    [0, 3.4, 1.0, 0],
  ];
  winPositions.forEach(([wx, wy, wz, ry]) => {
    const winMat = new THREE.MeshStandardMaterial({
      color: 0xf6bd68,
      emissive: 0xf6bd68,
      emissiveIntensity: 1.1,
      roughness: 0.2,
    });
    const win = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.14, 12), winMat);
    win.rotation.x = Math.PI / 2;
    win.rotation.z = ry;
    win.position.set(wx, wy, wz);
    group.add(win);
    windowsOut.push(win);
  });

  // Grand golden-teal canopies
  const canopies: [number, number, number, number, boolean][] = [
    [0, 5.2, 0, 2.35, false],
    [-1.7, 4.6, 0.5, 1.65, true],
    [1.8, 4.5, -0.4, 1.7, false],
    [0.2, 5.8, -1.2, 1.6, true],
    [0, 6.4, 0.4, 1.45, true],
  ];
  canopies.forEach(([cx, cy, cz, r, warm]) => {
    const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 2), warm ? leafWarmMat : leafGoldMat);
    puff.position.set(cx, cy, cz);
    puff.scale.set(1.2, 0.72, 1.2);
    puff.castShadow = true;
    puff.receiveShadow = true;
    group.add(puff);
  });

  return group;
}

export function createSignpost(): THREE.Group {
  const sign = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x5d3d2e, roughness: 0.85 });
  const arrowMat = new THREE.MeshStandardMaterial({
    color: 0xf6bd68,
    emissive: 0xf6bd68,
    emissiveIntensity: 0.55,
    roughness: 0.4,
  });

  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 1.85, 8), woodMat);
  post.position.y = 0.925;
  post.castShadow = true;
  sign.add(post);

  const boardLeft = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.22, 0.08), arrowMat);
  boardLeft.position.set(-0.28, 1.55, 0.06);
  boardLeft.rotation.y = 0.25;
  sign.add(boardLeft);

  const boardRight = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.22, 0.08), arrowMat);
  boardRight.position.set(0.28, 1.25, -0.06);
  boardRight.rotation.y = -0.25;
  sign.add(boardRight);

  return sign;
}

export function createSproutCluster(): THREE.Group {
  const sprout = new THREE.Group();
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x32b8b5, roughness: 0.7 });
  const bloomMat = new THREE.MeshStandardMaterial({
    color: 0xf6bd68,
    emissive: 0xf6bd68,
    emissiveIntensity: 0.9,
    roughness: 0.3,
  });

  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.35, 6), stemMat);
    stem.position.set(Math.cos(ang) * 0.16, 0.175, Math.sin(ang) * 0.16);
    sprout.add(stem);

    const bloom = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11, 0), bloomMat);
    bloom.position.set(stem.position.x, 0.38, stem.position.z);
    sprout.add(bloom);
  }
  return sprout;
}

