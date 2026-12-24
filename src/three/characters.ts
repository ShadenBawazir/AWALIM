import * as THREE from 'three';
import { CharacterId } from '../types/game';

export type CharacterMood = 'idle' | 'happy' | 'sad' | 'wave' | 'walk';

export interface CharacterRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  headGroup: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftEyelid: THREE.Mesh;
  rightEyelid: THREE.Mesh;
  mouthHappy: THREE.Mesh;
  mouthSad: THREE.Mesh;
  hitBox: THREE.Mesh;
  blinkTimer: number;
  mood: CharacterMood;
  baseScale: number;
}

export type NpcPreset =
  | 'lina'
  | 'maya'
  | 'kid_blue'
  | 'sami'
  | 'noor'
  | 'tariq'
  | 'zaid'
  | 'teaser1'
  | 'teaser2'
  | 'elder'
  | 'rami'
  | 'layla'
  | 'kareem'
  | 'hana'
  | 'nabil'
  | 'joud'
  | 'faris'
  | 'malak'
  | 'tarek';

function makeMat(color: number, roughness = 0.65, metalness = 0.05, emissive = 0x000000, emissiveIntensity = 0) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    emissive,
    emissiveIntensity,
  });
}

function createExpressiveFace(
  headGroup: THREE.Group,
  skinMat: THREE.Material,
  hairColor: number,
  cheekColor = 0xe78cb5
) {
  // Head sphere (slightly stylized wide cartoon proportions)
  const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 20), skinMat);
  headMesh.scale.set(1.03, 0.98, 0.97);
  headMesh.castShadow = true;
  headMesh.receiveShadow = true;
  headGroup.add(headMesh);

  // Ears
  const earGeo = new THREE.SphereGeometry(0.065, 12, 10);
  const leftEar = new THREE.Mesh(earGeo, skinMat);
  leftEar.position.set(-0.31, -0.02, -0.02);
  const rightEar = new THREE.Mesh(earGeo, skinMat);
  rightEar.position.set(0.31, -0.02, -0.02);
  headGroup.add(leftEar, rightEar);

  // Rosy cheeks
  const cheekMat = makeMat(cheekColor, 0.85, 0.0);
  const cheekGeo = new THREE.SphereGeometry(0.052, 12, 10);
  const leftCheek = new THREE.Mesh(cheekGeo, cheekMat);
  leftCheek.scale.set(1.1, 0.65, 0.35);
  leftCheek.position.set(-0.17, -0.075, 0.255);
  const rightCheek = new THREE.Mesh(cheekGeo, cheekMat);
  rightCheek.scale.set(1.1, 0.65, 0.35);
  rightCheek.position.set(0.17, -0.075, 0.255);
  headGroup.add(leftCheek, rightCheek);

  // Large expressive brown eyes
  const scleraMat = makeMat(0xfffaf0, 0.3, 0.0);
  const irisMat = makeMat(0x4b2a19, 0.2, 0.05);
  const pupilMat = makeMat(0x180e08, 0.15, 0.1);
  const shineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

  const buildEye = (xOffset: number) => {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(xOffset, 0.02, 0.275);

    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.072, 16, 14), scleraMat);
    sclera.scale.set(1.0, 1.12, 0.45);
    eyeGroup.add(sclera);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.05, 14, 12), irisMat);
    iris.scale.set(1, 1.1, 0.5);
    iris.position.set(0, 0, 0.022);
    eyeGroup.add(iris);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 10), pupilMat);
    pupil.scale.set(1, 1.05, 0.5);
    pupil.position.set(0, 0, 0.036);
    eyeGroup.add(pupil);

    const shine = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), shineMat);
    shine.position.set(0.018, 0.022, 0.047);
    eyeGroup.add(shine);

    const lid = new THREE.Mesh(
      new THREE.SphereGeometry(0.076, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
      skinMat
    );
    lid.scale.set(1.05, 1.14, 0.55);
    lid.position.set(0, 0.01, 0.01);
    lid.rotation.x = -Math.PI * 0.48; // open by default
    eyeGroup.add(lid);

    headGroup.add(eyeGroup);
    return lid;
  };

  const leftEyelid = buildEye(-0.115);
  const rightEyelid = buildEye(0.115);

  // Eyebrows
  const browMat = makeMat(hairColor, 0.8, 0);
  const browGeo = new THREE.CapsuleGeometry(0.016, 0.065, 4, 8);
  const leftBrow = new THREE.Mesh(browGeo, browMat);
  leftBrow.rotation.z = Math.PI / 2 - 0.12;
  leftBrow.position.set(-0.115, 0.125, 0.285);
  const rightBrow = new THREE.Mesh(browGeo, browMat);
  rightBrow.rotation.z = Math.PI / 2 + 0.12;
  rightBrow.position.set(0.115, 0.125, 0.285);
  headGroup.add(leftBrow, rightBrow);

  // Cute button nose
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), skinMat);
  nose.scale.set(1.1, 0.85, 0.9);
  nose.position.set(0, -0.04, 0.31);
  headGroup.add(nose);

  // Expressive mouth (happy smile arc & sad/concerned arc)
  const mouthMat = makeMat(0x8e3b46, 0.5, 0);
  const mouthHappy = new THREE.Mesh(
    new THREE.TorusGeometry(0.058, 0.014, 8, 16, Math.PI * 0.85),
    mouthMat
  );
  mouthHappy.position.set(0, -0.11, 0.288);
  mouthHappy.rotation.z = Math.PI * 1.07;
  headGroup.add(mouthHappy);

  const mouthSad = new THREE.Mesh(
    new THREE.TorusGeometry(0.048, 0.012, 8, 14, Math.PI * 0.75),
    mouthMat
  );
  mouthSad.position.set(0, -0.155, 0.285);
  mouthSad.rotation.z = Math.PI * 0.12;
  mouthSad.visible = false;
  headGroup.add(mouthSad);

  return { leftEyelid, rightEyelid, mouthHappy, mouthSad };
}

function buildAlmaHair(headGroup: THREE.Group) {
  const hairMat = makeMat(0x3a2318, 0.75, 0.05);
  const ribbonMat = makeMat(0xe78cb5, 0.45, 0.05, 0xe78cb5, 0.12);

  // Base hair cap
  const cap = new THREE.Mesh(
    new THREE.SphereGeometry(0.335, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.62),
    hairMat
  );
  cap.rotation.x = -0.25;
  cap.position.set(0, 0.03, -0.02);
  cap.castShadow = true;
  headGroup.add(cap);

  // Wavy side curls & back volume
  const curlPositions: [number, number, number, number][] = [
    [-0.27, 0.08, 0.06, 0.13],
    [0.27, 0.08, 0.06, 0.13],
    [-0.29, -0.08, -0.06, 0.14],
    [0.29, -0.08, -0.06, 0.14],
    [-0.24, -0.22, -0.14, 0.14],
    [0.24, -0.22, -0.14, 0.14],
    [0, -0.14, -0.28, 0.22],
    [-0.14, -0.22, -0.26, 0.16],
    [0.14, -0.22, -0.26, 0.16],
    [0, -0.30, -0.24, 0.16],
    [-0.16, 0.24, 0.16, 0.12],
    [0.16, 0.24, 0.16, 0.12],
    [0, 0.28, 0.12, 0.13],
  ];

  curlPositions.forEach(([x, y, z, r]) => {
    const curl = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), hairMat);
    curl.position.set(x, y, z);
    curl.castShadow = true;
    headGroup.add(curl);
  });

  // High half-up bun
  const bun = new THREE.Mesh(new THREE.SphereGeometry(0.165, 16, 14), hairMat);
  bun.position.set(0, 0.36, -0.11);
  bun.castShadow = true;
  headGroup.add(bun);

  // Pink ribbon bow
  const bowBand = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.025, 8, 18), ribbonMat);
  bowBand.position.set(0, 0.30, -0.11);
  bowBand.rotation.x = Math.PI / 2 - 0.3;
  headGroup.add(bowBand);

  const bowLeft = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), ribbonMat);
  bowLeft.scale.set(1.3, 0.75, 0.45);
  bowLeft.position.set(-0.08, 0.32, -0.22);
  bowLeft.rotation.z = 0.3;
  const bowRight = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), ribbonMat);
  bowRight.scale.set(1.3, 0.75, 0.45);
  bowRight.position.set(0.08, 0.32, -0.22);
  bowRight.rotation.z = -0.3;
  headGroup.add(bowLeft, bowRight);
}

function buildYasserHairAndGoggles(headGroup: THREE.Group) {
  const hairMat = makeMat(0x331f15, 0.78, 0.04);

  // Base cap
  const cap = new THREE.Mesh(
    new THREE.SphereGeometry(0.335, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairMat
  );
  cap.rotation.x = -0.22;
  cap.position.set(0, 0.03, -0.02);
  cap.castShadow = true;
  headGroup.add(cap);

  // Short messy curly tufts
  const tufts: [number, number, number, number][] = [
    [-0.18, 0.25, 0.16, 0.12],
    [0.0, 0.29, 0.18, 0.13],
    [0.17, 0.25, 0.16, 0.12],
    [-0.26, 0.14, 0.04, 0.12],
    [0.26, 0.14, 0.04, 0.12],
    [-0.15, 0.31, -0.06, 0.14],
    [0.15, 0.31, -0.06, 0.14],
    [0, 0.34, -0.02, 0.15],
    [0, 0.12, -0.28, 0.18],
    [-0.18, 0.05, -0.24, 0.14],
    [0.18, 0.05, -0.24, 0.14],
  ];
  tufts.forEach(([x, y, z, r]) => {
    const tuft = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), hairMat);
    tuft.position.set(x, y, z);
    tuft.castShadow = true;
    headGroup.add(tuft);
  });

  // Adventure goggles resting on forehead
  const strapMat = makeMat(0x523724, 0.7, 0.1);
  const frameMat = makeMat(0xc48b48, 0.35, 0.65);
  const lensMat = makeMat(0x55ddf2, 0.15, 0.2, 0x55ddf2, 0.35);

  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.325, 0.022, 8, 24), strapMat);
  strap.rotation.x = Math.PI / 2 - 0.35;
  strap.position.set(0, 0.20, -0.01);
  headGroup.add(strap);

  [-0.11, 0.11].forEach((gx) => {
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.055, 16), frameMat);
    rim.rotation.x = Math.PI / 2 - 0.35;
    rim.position.set(gx, 0.24, 0.265);
    headGroup.add(rim);

    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.064, 0.062, 16), lensMat);
    lens.rotation.x = Math.PI / 2 - 0.35;
    lens.position.set(gx, 0.24, 0.268);
    headGroup.add(lens);
  });

  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.025, 0.03), strapMat);
  bridge.position.set(0, 0.24, 0.28);
  headGroup.add(bridge);
}

export function createCharacterRig(id: CharacterId, scale = 1): CharacterRig {
  const root = new THREE.Group();
  root.scale.setScalar(scale);

  const isAlma = id === 'alma';
  const skinMat = makeMat(0xf1c2a0, 0.68, 0.02);
  const jacketMat = makeMat(isAlma ? 0xfff0d8 : 0x2b5b9e, 0.62, 0.05);
  const accentMat = makeMat(isAlma ? 0xe78cb5 : 0xf6bd68, 0.5, 0.08);
  const pantsMat = makeMat(0x6e4e37, 0.78, 0.04);
  const shoeMat = makeMat(isAlma ? 0xe78cb5 : 0x4b3221, 0.55, 0.08);
  const soleMat = makeMat(0xfff0d8, 0.65, 0.02);

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  // Legs & Shoes (grounded so y=0 is sole bottom!)
  const buildLeg = (xPos: number) => {
    const legGroup = new THREE.Group();
    legGroup.position.set(xPos, 0.42, 0);

    const pant = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.16, 6, 12), pantsMat);
    pant.position.set(0, -0.14, 0);
    pant.castShadow = true;
    legGroup.add(pant);

    const shoe = new THREE.Mesh(new THREE.CapsuleGeometry(0.088, 0.09, 6, 12), shoeMat);
    shoe.rotation.x = Math.PI / 2;
    shoe.position.set(0, -0.34, 0.045);
    shoe.castShadow = true;
    legGroup.add(shoe);

    const sole = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.098, 0.035, 14), soleMat);
    sole.scale.set(0.95, 1, 1.35);
    sole.position.set(0, -0.402, 0.045);
    legGroup.add(sole);

    bodyGroup.add(legGroup);
    return legGroup;
  };

  const leftLeg = buildLeg(-0.125);
  const rightLeg = buildLeg(0.125);

  // Torso / Jacket
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.24, 8, 16), jacketMat);
  torso.scale.set(1.05, 1.0, 0.88);
  torso.position.set(0, 0.68, 0);
  torso.castShadow = true;
  torso.receiveShadow = true;
  bodyGroup.add(torso);

  // Jacket accent trim / collar / scarf
  if (isAlma) {
    // Pink collar & zipper stripe & pocket trim
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.035, 8, 18), accentMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 0.89, 0);
    bodyGroup.add(collar);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.34, 0.04), accentMat);
    stripe.position.set(0, 0.69, 0.195);
    bodyGroup.add(stripe);
  } else {
    // Yasser's golden-yellow scarf
    const scarfRing = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.055, 10, 20), accentMat);
    scarfRing.rotation.x = Math.PI / 2 + 0.1;
    scarfRing.position.set(0, 0.89, 0.01);
    scarfRing.castShadow = true;
    bodyGroup.add(scarfRing);

    const scarfTail = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.16, 6, 10), accentMat);
    scarfTail.rotation.z = -0.25;
    scarfTail.position.set(0.12, 0.74, 0.19);
    scarfTail.castShadow = true;
    bodyGroup.add(scarfTail);
  }

  // Backpack
  const packGroup = new THREE.Group();
  packGroup.position.set(0, 0.68, -0.23);
  const packMainMat = makeMat(isAlma ? 0x9c78d3 : 0x7a5438, 0.68, 0.06);
  const packTrimMat = makeMat(isAlma ? 0xe78cb5 : 0xf6bd68, 0.5, 0.15);

  const packBody = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.18), packMainMat);
  packBody.castShadow = true;
  packGroup.add(packBody);

  const packFlap = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.12, 0.195), packTrimMat);
  packFlap.position.set(0, 0.1, 0);
  packGroup.add(packFlap);

  const bedroll = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 0.34, 12),
    makeMat(0xfff0d8, 0.8, 0)
  );
  bedroll.rotation.z = Math.PI / 2;
  bedroll.position.set(0, 0.21, 0);
  packGroup.add(bedroll);

  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.03), makeMat(0xf6bd68, 0.3, 0.7));
  buckle.position.set(0, 0.03, -0.095);
  packGroup.add(buckle);
  bodyGroup.add(packGroup);

  // Arms
  const buildArm = (side: -1 | 1) => {
    const armGroup = new THREE.Group();
    armGroup.position.set(side * 0.26, 0.82, 0);

    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.19, 6, 12), jacketMat);
    sleeve.position.set(0, -0.12, 0);
    sleeve.castShadow = true;
    armGroup.add(sleeve);

    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.045, 12), accentMat);
    cuff.position.set(0, -0.22, 0);
    armGroup.add(cuff);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.064, 12, 10), skinMat);
    hand.position.set(0, -0.27, 0);
    armGroup.add(hand);

    bodyGroup.add(armGroup);
    return armGroup;
  };

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  // Head
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.21, 0);
  bodyGroup.add(headGroup);

  const face = createExpressiveFace(headGroup, skinMat, 0x3a2318);
  if (isAlma) {
    buildAlmaHair(headGroup);
  } else {
    buildYasserHairAndGoggles(headGroup);
  }

  // Invisible hitBox for effortless clicking
  const hitBox = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.45, 1.65, 10),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitBox.position.set(0, 0.82, 0);
  root.add(hitBox);

  return {
    root,
    bodyGroup,
    headGroup,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    leftEyelid: face.leftEyelid,
    rightEyelid: face.rightEyelid,
    mouthHappy: face.mouthHappy,
    mouthSad: face.mouthSad,
    hitBox,
    blinkTimer: Math.random() * 3,
    mood: 'idle',
    baseScale: scale,
  };
}

export function createNpcRig(preset: NpcPreset, scale = 0.92): CharacterRig {
  const palette: Record<
    NpcPreset,
    { shirt: number; accent: number; pants: number; hair: number; skin: number; isElder?: boolean }
  > = {
    lina: { shirt: 0x9c78d3, accent: 0xfff0d8, pants: 0x3b4d70, hair: 0x3e2723, skin: 0xf0bfa0 },
    maya: { shirt: 0x32b8b5, accent: 0xf6bd68, pants: 0x5c4332, hair: 0x2a1b12, skin: 0xdca583 },
    kid_blue: { shirt: 0x55ddf2, accent: 0x25466b, pants: 0x4b3b2c, hair: 0x4a2e1b, skin: 0xf3cbb0 },
    sami: { shirt: 0xf6bd68, accent: 0x25466b, pants: 0x5d4037, hair: 0x21150e, skin: 0xd9a07c },
    noor: { shirt: 0xe78cb5, accent: 0x55ddf2, pants: 0x2c4268, hair: 0x3b2416, skin: 0xf2c5a8 },
    tariq: { shirt: 0x32b8b5, accent: 0xfff0d8, pants: 0x4b3a2e, hair: 0x2c1b12, skin: 0xe5b293 },
    zaid: { shirt: 0x55ddf2, accent: 0xf6bd68, pants: 0x4d3a2c, hair: 0x2d1c13, skin: 0xebba98 },
    teaser1: { shirt: 0x7b569e, accent: 0x25466b, pants: 0x3b3042, hair: 0x3a2417, skin: 0xe7b698 },
    teaser2: { shirt: 0x3a5a8c, accent: 0x9c78d3, pants: 0x3b3544, hair: 0x251710, skin: 0xd9a484 },
    elder: { shirt: 0x25466b, accent: 0xf6bd68, pants: 0x172d4b, hair: 0xe6e0d8, skin: 0xe6b595, isElder: true },
    rami: { shirt: 0x2f5f8a, accent: 0xf6bd68, pants: 0x4b3b2c, hair: 0x2b1b12, skin: 0xebba98 },
    layla: { shirt: 0x9c78d3, accent: 0x55ddf2, pants: 0x25466b, hair: 0x2d1a10, skin: 0xf1c2a0 },
    kareem: { shirt: 0x32b8b5, accent: 0xf6bd68, pants: 0x3d3028, hair: 0x1e140e, skin: 0xd9a07c },
    hana: { shirt: 0xe78cb5, accent: 0xfff0d8, pants: 0x3b4d70, hair: 0x3c2214, skin: 0xf3cbb0 },
    nabil: { shirt: 0x172d4b, accent: 0x55ddf2, pants: 0x25466b, hair: 0xdcd7cf, skin: 0xe2b192, isElder: true },
    joud: { shirt: 0xe78cb5, accent: 0xf6bd68, pants: 0x4b382a, hair: 0x352014, skin: 0xf0bfa0 },
    faris: { shirt: 0x32b8b5, accent: 0xfff0d8, pants: 0x3e2d20, hair: 0x21150e, skin: 0xdda482 },
    malak: { shirt: 0x9c78d3, accent: 0xf6bd68, pants: 0x4c3a2c, hair: 0x2f1d13, skin: 0xf2c5a8 },
    tarek: { shirt: 0xf6bd68, accent: 0x32b8b5, pants: 0x4b3b2c, hair: 0x281810, skin: 0xe5b293 },
  };

  const cfg = palette[preset];
  const root = new THREE.Group();
  root.scale.setScalar(scale * (cfg.isElder ? 1.18 : 0.96));

  const skinMat = makeMat(cfg.skin, 0.68, 0.02);
  const shirtMat = makeMat(cfg.shirt, 0.62, 0.06);
  const accentMat = makeMat(cfg.accent, 0.5, 0.1);
  const pantsMat = makeMat(cfg.pants, 0.78, 0.04);
  const hairMat = makeMat(cfg.hair, 0.75, 0.04);

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const buildLeg = (xPos: number) => {
    const legGroup = new THREE.Group();
    legGroup.position.set(xPos, 0.42, 0);
    const pant = new THREE.Mesh(new THREE.CapsuleGeometry(0.088, 0.16, 6, 10), pantsMat);
    pant.position.set(0, -0.14, 0);
    pant.castShadow = true;
    legGroup.add(pant);

    const shoe = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.082, 0.08, 6, 10),
      makeMat(0x4b3221, 0.6, 0.05)
    );
    shoe.rotation.x = Math.PI / 2;
    shoe.position.set(0, -0.34, 0.04);
    legGroup.add(shoe);
    bodyGroup.add(legGroup);
    return legGroup;
  };

  const leftLeg = buildLeg(-0.115);
  const rightLeg = buildLeg(0.115);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.205, 0.25, 8, 14), shirtMat);
  torso.position.set(0, 0.68, 0);
  torso.castShadow = true;
  bodyGroup.add(torso);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.032, 8, 16), accentMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.89, 0);
  bodyGroup.add(collar);

  const buildArm = (side: -1 | 1) => {
    const armGroup = new THREE.Group();
    armGroup.position.set(side * 0.24, 0.82, 0);
    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.18, 6, 10), shirtMat);
    sleeve.position.set(0, -0.12, 0);
    sleeve.castShadow = true;
    armGroup.add(sleeve);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.058, 10, 8), skinMat);
    hand.position.set(0, -0.25, 0);
    armGroup.add(hand);
    bodyGroup.add(armGroup);
    return armGroup;
  };

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.19, 0);
  bodyGroup.add(headGroup);

  const face = createExpressiveFace(headGroup, skinMat, cfg.hair);

  // Simple rounded hair cap + distinctive tuft
  const cap = new THREE.Mesh(
    new THREE.SphereGeometry(0.33, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.6),
    hairMat
  );
  cap.rotation.x = -0.22;
  cap.position.set(0, 0.03, -0.02);
  cap.castShadow = true;
  headGroup.add(cap);

  if (cfg.isElder) {
    // Cozy silver bun & golden shawl accent
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), hairMat);
    bun.position.set(0, 0.24, -0.22);
    headGroup.add(bun);
  } else {
    const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), hairMat);
    tuft.position.set(0.08, 0.27, 0.12);
    headGroup.add(tuft);
  }

  const hitBox = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.45, 1.65, 10),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitBox.position.set(0, 0.82, 0);
  root.add(hitBox);

  return {
    root,
    bodyGroup,
    headGroup,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    leftEyelid: face.leftEyelid,
    rightEyelid: face.rightEyelid,
    mouthHappy: face.mouthHappy,
    mouthSad: face.mouthSad,
    hitBox,
    blinkTimer: Math.random() * 3,
    mood: 'idle',
    baseScale: scale,
  };
}

export function animateCharacterRig(rig: CharacterRig, time: number, delta: number) {
  // Blink cycle
  rig.blinkTimer -= delta;
  if (rig.blinkTimer <= 0) {
    rig.blinkTimer = 2.8 + Math.random() * 2.4;
  }
  const isBlinking = rig.blinkTimer < 0.14;
  const targetLidRot = isBlinking ? 0.05 : -Math.PI * 0.48;
  rig.leftEyelid.rotation.x = THREE.MathUtils.lerp(rig.leftEyelid.rotation.x, targetLidRot, 0.45);
  rig.rightEyelid.rotation.x = THREE.MathUtils.lerp(rig.rightEyelid.rotation.x, targetLidRot, 0.45);

  // Mouth state
  const isSad = rig.mood === 'sad';
  rig.mouthHappy.visible = !isSad;
  rig.mouthSad.visible = isSad;

  // Limb & body animation
  if (rig.mood === 'walk') {
    const stride = Math.sin(time * 9.5);
    rig.leftLeg.rotation.x = stride * 0.55;
    rig.rightLeg.rotation.x = -stride * 0.55;
    rig.leftArm.rotation.x = -stride * 0.45;
    rig.rightArm.rotation.x = stride * 0.45;
    rig.leftArm.rotation.z = -0.1;
    rig.rightArm.rotation.z = 0.1;
    rig.bodyGroup.position.y = Math.abs(Math.sin(time * 9.5)) * 0.055;
    rig.headGroup.rotation.x = 0.04;
  } else if (rig.mood === 'wave') {
    rig.leftLeg.rotation.x = THREE.MathUtils.lerp(rig.leftLeg.rotation.x, 0, 0.15);
    rig.rightLeg.rotation.x = THREE.MathUtils.lerp(rig.rightLeg.rotation.x, 0, 0.15);
    rig.leftArm.rotation.x = Math.sin(time * 2) * 0.08;
    rig.leftArm.rotation.z = -0.14;
    rig.rightArm.rotation.x = -0.35;
    rig.rightArm.rotation.z = 2.35 + Math.sin(time * 7) * 0.32;
    rig.bodyGroup.position.y = Math.abs(Math.sin(time * 4)) * 0.045;
    rig.headGroup.rotation.z = Math.sin(time * 3) * 0.07;
    rig.headGroup.rotation.x = -0.05;
  } else if (rig.mood === 'happy') {
    rig.leftLeg.rotation.x = 0;
    rig.rightLeg.rotation.x = 0;
    rig.leftArm.rotation.z = -0.55 - Math.sin(time * 5) * 0.15;
    rig.rightArm.rotation.z = 0.55 + Math.sin(time * 5) * 0.15;
    rig.leftArm.rotation.x = -0.2;
    rig.rightArm.rotation.x = -0.2;
    rig.bodyGroup.position.y = Math.abs(Math.sin(time * 4.5)) * 0.08;
    rig.headGroup.rotation.x = -0.06;
    rig.headGroup.rotation.z = Math.sin(time * 2.5) * 0.05;
  } else if (rig.mood === 'sad') {
    rig.leftLeg.rotation.x = 0;
    rig.rightLeg.rotation.x = 0;
    rig.leftArm.rotation.z = -0.08;
    rig.rightArm.rotation.z = 0.08;
    rig.leftArm.rotation.x = 0.12;
    rig.rightArm.rotation.x = 0.12;
    rig.bodyGroup.position.y = Math.sin(time * 1.4) * 0.012;
    rig.headGroup.rotation.x = 0.22;
    rig.headGroup.rotation.z = Math.sin(time * 1.2) * 0.03;
  } else {
    // Cozy idle breathing
    rig.leftLeg.rotation.x = THREE.MathUtils.lerp(rig.leftLeg.rotation.x, 0, 0.15);
    rig.rightLeg.rotation.x = THREE.MathUtils.lerp(rig.rightLeg.rotation.x, 0, 0.15);
    rig.leftArm.rotation.x = THREE.MathUtils.lerp(rig.leftArm.rotation.x, Math.sin(time * 1.8) * 0.05, 0.15);
    rig.rightArm.rotation.x = THREE.MathUtils.lerp(rig.rightArm.rotation.x, -Math.sin(time * 1.8) * 0.05, 0.15);
    rig.leftArm.rotation.z = THREE.MathUtils.lerp(rig.leftArm.rotation.z, -0.14, 0.15);
    rig.rightArm.rotation.z = THREE.MathUtils.lerp(rig.rightArm.rotation.z, 0.14, 0.15);
    rig.bodyGroup.position.y = Math.sin(time * 2.1) * 0.022;
    rig.headGroup.rotation.x = THREE.MathUtils.lerp(rig.headGroup.rotation.x, Math.sin(time * 1.1) * 0.03, 0.12);
    rig.headGroup.rotation.z = THREE.MathUtils.lerp(rig.headGroup.rotation.z, Math.sin(time * 0.8) * 0.04, 0.12);
  }
}
