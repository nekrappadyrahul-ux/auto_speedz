import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { BRAND_COLORS, INTRO_MEDIA } from '../../config/media';
import type { PerformanceTier } from '../../utils/performanceTier';

export interface M4SceneRig {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  carRoot: THREE.Group;
  rearWheels: THREE.Object3D[];
  frontWheels: THREE.Object3D[];
  driverDoorPivot: THREE.Object3D;
  headlightSpots: THREE.SpotLight[];
  headlightGlowMeshes: THREE.Mesh[];
  taillightGlowMeshes: THREE.Mesh[];
  interiorGlow: THREE.PointLight;
  emitSmoke: (intensity: number, dt: number) => void;
  updateSmoke: (dt: number) => void;
  stampSkidMark: () => void;
  dispose: () => void;
}

function createRadialSmokeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    grad.addColorStop(0, 'rgba(217, 221, 225, 0.72)');
    grad.addColorStop(0.45, 'rgba(217, 221, 225, 0.28)');
    grad.addColorStop(1, 'rgba(217, 221, 225, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createWheel(radius: number, width: number): THREE.Group {
  const wheel = new THREE.Group();

  const tireGeo = new THREE.CylinderGeometry(radius, radius, width, 24);
  tireGeo.rotateZ(Math.PI / 2);
  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x0e1014,
    roughness: 0.78,
    metalness: 0.12,
  });
  const tire = new THREE.Mesh(tireGeo, tireMat);
  wheel.add(tire);

  const rimGeo = new THREE.CylinderGeometry(radius * 0.68, radius * 0.68, width + 0.015, 16);
  rimGeo.rotateZ(Math.PI / 2);
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0x262c36,
    roughness: 0.28,
    metalness: 0.88,
  });
  const rim = new THREE.Mesh(rimGeo, rimMat);
  wheel.add(rim);

  // Spoke bar so wheel spin is clearly visible during drift
  const spokeGeo = new THREE.BoxGeometry(width + 0.025, radius * 1.18, 0.045);
  const spokeMat = new THREE.MeshStandardMaterial({
    color: 0xd9dde1,
    roughness: 0.22,
    metalness: 0.92,
  });
  for (let i = 0; i < 3; i += 1) {
    const spoke = new THREE.Mesh(spokeGeo, spokeMat);
    spoke.rotation.x = (i * Math.PI) / 3;
    wheel.add(spoke);
  }

  // Performance caliper accent
  const caliperGeo = new THREE.BoxGeometry(width * 0.45, radius * 0.44, radius * 0.28);
  const caliperMat = new THREE.MeshStandardMaterial({
    color: 0xd7141a,
    emissive: 0x4a0507,
    roughness: 0.35,
    metalness: 0.65,
  });
  const caliper = new THREE.Mesh(caliperGeo, caliperMat);
  caliper.position.set(0, 0.04, -radius * 0.32);
  wheel.add(caliper);

  return wheel;
}

function buildProceduralM4(): {
  carRoot: THREE.Group;
  rearWheels: THREE.Object3D[];
  frontWheels: THREE.Object3D[];
  driverDoorPivot: THREE.Object3D;
  headlightGlowMeshes: THREE.Mesh[];
  taillightGlowMeshes: THREE.Mesh[];
  interiorGlow: THREE.PointLight;
} {
  const carRoot = new THREE.Group();

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: 0x161a20,
    metalness: 0.86,
    roughness: 0.22,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });

  const carbonMat = new THREE.MeshStandardMaterial({
    color: 0x0b0d11,
    metalness: 0.45,
    roughness: 0.42,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x090c12,
    metalness: 0.15,
    roughness: 0.06,
    transparent: true,
    opacity: 0.72,
    clearcoat: 1.0,
  });

  // Lower sculpted chassis (car faces +Z)
  const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.46, 4.55), bodyMat);
  lowerBody.position.set(0, 0.56, 0);
  carRoot.add(lowerBody);

  // Hood slope
  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.16, 1.52), bodyMat);
  hood.position.set(0, 0.78, 1.38);
  hood.rotation.x = 0.07;
  carRoot.add(hood);

  // Cabin greenhouse
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.46, 1.98), glassMat);
  cabin.position.set(0, 1.0, -0.18);
  carRoot.add(cabin);

  // Carbon roof
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.06, 1.48), carbonMat);
  roof.position.set(0, 1.24, -0.22);
  carRoot.add(roof);

  // Rear deck & M4 carbon lip spoiler
  const trunk = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.14, 0.88), bodyMat);
  trunk.position.set(0, 0.81, -1.72);
  carRoot.add(trunk);

  const spoiler = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.05, 0.18), carbonMat);
  spoiler.position.set(0, 0.93, -2.14);
  spoiler.rotation.x = -0.16;
  carRoot.add(spoiler);

  // Front splitter & rear diffuser
  const splitter = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.06, 0.34), carbonMat);
  splitter.position.set(0, 0.32, 2.24);
  carRoot.add(splitter);

  // Driver-side door (left side +X when facing +Z in LHD, pivoted at front A-pillar)
  const driverDoorPivot = new THREE.Group();
  driverDoorPivot.position.set(0.95, 0.62, 0.56);

  const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 1.28), bodyMat);
  doorPanel.position.set(0, 0, -0.64);
  driverDoorPivot.add(doorPanel);

  const doorTrim = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.04, 1.24), carbonMat);
  doorTrim.position.set(0, -0.2, -0.64);
  driverDoorPivot.add(doorTrim);

  carRoot.add(driverDoorPivot);

  // Cockpit glowing dashboard accent visible when door opens
  const dashGlow = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.04, 0.14),
    new THREE.MeshBasicMaterial({ color: 0xff9f1c })
  );
  dashGlow.position.set(0.18, 0.82, 0.48);
  carRoot.add(dashGlow);

  const interiorGlow = new THREE.PointLight(0xff9f1c, 0, 3.2, 2);
  interiorGlow.position.set(0.22, 0.96, 0.05);
  carRoot.add(interiorGlow);

  // Twin signature angel-eye / laser headlights
  const headlightGlowMeshes: THREE.Mesh[] = [];
  const headlightMat = new THREE.MeshBasicMaterial({ color: 0xf7fafc });
  const drlMat = new THREE.MeshBasicMaterial({ color: 0xff9f1c });

  [-0.64, 0.64].forEach((x) => {
    const lens = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.09, 0.06), headlightMat);
    lens.position.set(x, 0.63, 2.28);
    lens.visible = false;
    carRoot.add(lens);
    headlightGlowMeshes.push(lens);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.025, 0.06), drlMat);
    brow.position.set(x, 0.69, 2.285);
    brow.visible = false;
    carRoot.add(brow);
    headlightGlowMeshes.push(brow);
  });

  // Twin red OLED taillights
  const taillightGlowMeshes: THREE.Mesh[] = [];
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xd7141a });
  [-0.66, 0.66].forEach((x) => {
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.06), tailMat);
    tail.position.set(x, 0.69, -2.28);
    tail.visible = false;
    carRoot.add(tail);
    taillightGlowMeshes.push(tail);
  });

  // Wheels
  const fl = createWheel(0.36, 0.25);
  fl.position.set(0.92, 0.36, 1.42);
  const fr = createWheel(0.36, 0.25);
  fr.position.set(-0.92, 0.36, 1.42);
  const rl = createWheel(0.38, 0.28);
  rl.position.set(0.94, 0.38, -1.42);
  const rr = createWheel(0.38, 0.28);
  rr.position.set(-0.94, 0.38, -1.42);

  carRoot.add(fl, fr, rl, rr);

  return {
    carRoot,
    rearWheels: [rl, rr],
    frontWheels: [fl, fr],
    driverDoorPivot,
    headlightGlowMeshes,
    taillightGlowMeshes,
    interiorGlow,
  };
}

export async function createBmwM4IntroRig(
  tier: PerformanceTier,
  onProgress: (pct: number) => void
): Promise<M4SceneRig> {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x090b0e);
  scene.fog = new THREE.FogExp2(0x090b0e, 0.032);

  const camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.1, 180);
  camera.position.set(2.4, 1.05, 8.2);
  camera.lookAt(0, 0.65, 0);

  // Subtle moody overhead & rim street lighting
  const ambient = new THREE.AmbientLight(0x283244, 0.45);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xd9dde1, 1.15);
  keyLight.position.set(6, 10, 8);
  scene.add(keyLight);

  const redRim = new THREE.PointLight(0xd7141a, 2.4, 24, 1.6);
  redRim.position.set(-5.5, 2.6, -4.5);
  scene.add(redRim);

  const amberStreet = new THREE.PointLight(0xff9f1c, 2.1, 28, 1.6);
  amberStreet.position.set(5.5, 3.8, 3.0);
  scene.add(amberStreet);

  // Wet asphalt street plane
  const roadGeo = new THREE.PlaneGeometry(120, 140);
  roadGeo.rotateX(-Math.PI / 2);
  const roadMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(BRAND_COLORS.asphalt),
    roughness: 0.14,
    metalness: 0.72,
  });
  const road = new THREE.Mesh(roadGeo, roadMat);
  scene.add(road);

  // Subtle dashed wet lane markings for speed sensation
  const laneGroup = new THREE.Group();
  const dashGeo = new THREE.PlaneGeometry(0.14, 2.4);
  dashGeo.rotateX(-Math.PI / 2);
  const dashMat = new THREE.MeshBasicMaterial({
    color: 0xd9dde1,
    transparent: true,
    opacity: 0.16,
  });
  for (let z = -60; z <= 30; z += 6) {
    const dash = new THREE.Mesh(dashGeo, dashMat);
    dash.position.set(-2.6, 0.005, z);
    laneGroup.add(dash);
  }
  scene.add(laneGroup);

  // Build or load BMW M4
  let carRig = buildProceduralM4();

  if (INTRO_MEDIA.manifest.hasCustomBmwModel) {
    try {
      const loader = new GLTFLoader();
      const draco = new DRACOLoader();
      draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
      loader.setDRACOLoader(draco);

      const gltf = await loader.loadAsync(INTRO_MEDIA.bmwModelUrl, (evt) => {
        if (evt.total > 0) {
          onProgress(Math.min(95, Math.round((evt.loaded / evt.total) * 100)));
        }
      });
      draco.dispose();

      const customRoot = gltf.scene;
      // Normalize scale if needed & search common mesh names
      const rearWheels: THREE.Object3D[] = [];
      const frontWheels: THREE.Object3D[] = [];
      let driverDoor: THREE.Object3D | null = null;

      customRoot.traverse((obj) => {
        const name = obj.name.toLowerCase();
        if (name.includes('wheel') && (name.includes('rear') || name.includes('rl') || name.includes('rr'))) {
          rearWheels.push(obj);
        } else if (name.includes('wheel') && (name.includes('front') || name.includes('fl') || name.includes('fr'))) {
          frontWheels.push(obj);
        } else if (!driverDoor && (name.includes('door_fl') || name.includes('driver_door') || name.includes('door_left'))) {
          driverDoor = obj;
        }
      });

      const fallbackDoor = new THREE.Group();
      carRig = {
        carRoot: customRoot,
        rearWheels,
        frontWheels,
        driverDoorPivot: driverDoor ?? fallbackDoor,
        headlightGlowMeshes: [],
        taillightGlowMeshes: [],
        interiorGlow: new THREE.PointLight(0xff9f1c, 0, 3.2, 2),
      };
      carRig.carRoot.add(carRig.interiorGlow);
      onProgress(100);
    } catch {
      onProgress(100);
    }
  } else {
    onProgress(100);
  }

  scene.add(carRig.carRoot);

  // Volumetric SpotLights attached to M4 front bumper
  const headlightSpots: THREE.SpotLight[] = [];
  [-0.64, 0.64].forEach((x) => {
    const spot = new THREE.SpotLight(0xf7fafc, 0, 42, Math.PI / 5.2, 0.52, 1.4);
    spot.position.set(x, 0.64, 2.25);
    const target = new THREE.Object3D();
    target.position.set(x * 1.35, 0.12, 16);
    carRig.carRoot.add(spot, target);
    spot.target = target;
    headlightSpots.push(spot);
  });

  // Smoke particle pool
  const maxSmoke = tier === 'high' ? 76 : 40;
  const smokeTex = createRadialSmokeTexture();
  const smokePool: Array<{
    sprite: THREE.Sprite;
    vx: number;
    vy: number;
    vz: number;
    age: number;
    life: number;
    active: boolean;
  }> = [];

  for (let i = 0; i < maxSmoke; i += 1) {
    const mat = new THREE.SpriteMaterial({
      map: smokeTex,
      color: new THREE.Color(BRAND_COLORS.smoke),
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.visible = false;
    scene.add(sprite);
    smokePool.push({
      sprite,
      vx: 0,
      vy: 0,
      vz: 0,
      age: 0,
      life: 1,
      active: false,
    });
  }

  let smokeCursor = 0;
  let smokeAccumulator = 0;
  const worldVec = new THREE.Vector3();

  const spawnPuffAt = (localPos: THREE.Vector3, intensity: number) => {
    const item = smokePool[smokeCursor];
    smokeCursor = (smokeCursor + 1) % smokePool.length;
    worldVec.copy(localPos).applyMatrix4(carRig.carRoot.matrixWorld);
    item.sprite.position.copy(worldVec);
    item.sprite.position.y = 0.24 + Math.random() * 0.14;
    const baseScale = 0.65 + Math.random() * 0.45 * intensity;
    item.sprite.scale.set(baseScale, baseScale, 1);
    item.sprite.visible = true;
    item.sprite.material.opacity = 0.42 * intensity;
    item.vx = (Math.random() - 0.5) * 0.9;
    item.vy = 0.45 + Math.random() * 0.55;
    item.vz = -0.8 - Math.random() * 0.9;
    item.age = 0;
    item.life = 0.85 + Math.random() * 0.65;
    item.active = true;
  };

  const emitSmoke = (intensity: number, dt: number) => {
    if (intensity <= 0.02) return;
    carRig.carRoot.updateMatrixWorld();
    smokeAccumulator += dt * (tier === 'high' ? 42 : 24) * intensity;
    while (smokeAccumulator >= 1) {
      smokeAccumulator -= 1;
      spawnPuffAt(new THREE.Vector3(0.92, 0.2, -1.45), intensity);
      spawnPuffAt(new THREE.Vector3(-0.92, 0.2, -1.45), intensity);
    }
  };

  const updateSmoke = (dt: number) => {
    for (const item of smokePool) {
      if (!item.active) continue;
      item.age += dt;
      if (item.age >= item.life) {
        item.active = false;
        item.sprite.visible = false;
        continue;
      }
      const p = item.age / item.life;
      item.sprite.position.x += item.vx * dt;
      item.sprite.position.y += item.vy * dt;
      item.sprite.position.z += item.vz * dt;
      const growth = 1 + p * 2.4;
      item.sprite.scale.set(growth, growth, 1);
      item.sprite.material.opacity = (1 - p) * 0.36;
    }
  };

  // Skid/tyre mark pool stamped onto wet asphalt during sideways drift
  const skidGroup = new THREE.Group();
  scene.add(skidGroup);
  const skidGeo = new THREE.PlaneGeometry(0.26, 0.55);
  skidGeo.rotateX(-Math.PI / 2);
  const skidMat = new THREE.MeshBasicMaterial({
    color: 0x050608,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
  });
  const emberMat = new THREE.MeshBasicMaterial({
    color: 0xff9f1c,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  });

  const maxSkids = 90;
  const skidMeshes: THREE.Mesh[] = [];
  const prevWheelPos = [new THREE.Vector3(), new THREE.Vector3()];
  let hasPrevSkid = false;

  const stampSkidMark = () => {
    carRig.carRoot.updateMatrixWorld();
    const offsets = [new THREE.Vector3(0.94, 0.01, -1.42), new THREE.Vector3(-0.94, 0.01, -1.42)];
    offsets.forEach((offset, idx) => {
      const curr = offset.clone().applyMatrix4(carRig.carRoot.matrixWorld);
      curr.y = 0.012;
      if (hasPrevSkid && curr.distanceTo(prevWheelPos[idx]) > 0.16 && skidMeshes.length < maxSkids) {
        const mark = new THREE.Mesh(skidGeo, idx === 0 && skidMeshes.length % 4 === 0 ? emberMat : skidMat);
        mark.position.copy(curr);
        mark.rotation.y = Math.atan2(curr.x - prevWheelPos[idx].x, curr.z - prevWheelPos[idx].z);
        skidGroup.add(mark);
        skidMeshes.push(mark);
      }
      prevWheelPos[idx].copy(curr);
    });
    hasPrevSkid = true;
  };

  const dispose = () => {
    smokeTex.dispose();
    skidGeo.dispose();
    skidMat.dispose();
    emberMat.dispose();
    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Sprite) {
        obj.geometry?.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material?.dispose();
        }
      }
    });
  };

  return {
    scene,
    camera,
    carRoot: carRig.carRoot,
    rearWheels: carRig.rearWheels,
    frontWheels: carRig.frontWheels,
    driverDoorPivot: carRig.driverDoorPivot,
    headlightSpots,
    headlightGlowMeshes: carRig.headlightGlowMeshes,
    taillightGlowMeshes: carRig.taillightGlowMeshes,
    interiorGlow: carRig.interiorGlow,
    emitSmoke,
    updateSmoke,
    stampSkidMark,
    dispose,
  };
}
