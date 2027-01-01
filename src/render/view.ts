import * as THREE from "three/webgpu";
import { pass } from "three/tsl";
import { bloom } from "three/addons/tsl/display/BloomNode.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clone as cloneSkinned } from "three/addons/utils/SkeletonUtils.js";
import { QUALITY, MOUND, CHAMBER, type QualityTier } from "../config/balance";
import { moundShape, visualScale, type World, fleeingThieves } from "../sim/world";

const ASSET = "./";

export class GameView {
  renderer: THREE.WebGPURenderer;
  scene = new THREE.Scene();
  camera: THREE.PerspectiveCamera;
  tier: QualityTier;
  backend = "unknown";
  private dragon = new THREE.Group();
  private mound = new THREE.Group();
  private coins: THREE.InstancedMesh;
  private loose: THREE.InstancedMesh;
  private enemies = new Map<number, THREE.Object3D>();
  private templates = new Map<string, THREE.Object3D>();
  private dummy = new THREE.Object3D();
  private moundLight: THREE.PointLight;
  private breath: THREE.Mesh;
  private shake = 0;
  private camDist = 19;
  private ready = false;
  private pipeline: THREE.RenderPipeline | null = null;
  readonly canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement, tier: QualityTier, forceGL: boolean) {
    this.canvas = canvas;
    this.tier = tier;
    const q = QUALITY[tier];
    this.renderer = new THREE.WebGPURenderer({ canvas, antialias: tier !== "low", forceWebGL: forceGL });
    this.camera = new THREE.PerspectiveCamera(tier === "medium" || tier === "low" ? 48 : 44, 1, 0.1, 180);
    this.coins = new THREE.InstancedMesh(coinGeometry(), goldMaterial(), q.moundCoins);
    this.loose = new THREE.InstancedMesh(coinGeometry(), goldMaterial(), q.physicsCoins);
    this.moundLight = new THREE.PointLight(0xffb830, 8, 28, 1.6);
    this.breath = new THREE.Mesh(
      new THREE.ConeGeometry(1.6, 8, 16, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xffc24a, transparent: true, opacity: 0.0, side: THREE.DoubleSide }),
    );
    this.breath.rotation.x = Math.PI / 2;
  }

  async init(): Promise<void> {
    await this.renderer.init();
    const backend = (this.renderer as unknown as { backend?: { isWebGPUBackend?: boolean } }).backend;
    this.backend = backend?.isWebGPUBackend ? "WebGPU" : "WebGL2";
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, QUALITY[this.tier].pixelRatio));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = QUALITY[this.tier].shadows > 0;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.scene.background = new THREE.Color(0x0c101b);
    this.scene.fog = new THREE.FogExp2(0x0b0e18, 0.012);
    this.scene.environment = makeCavernEnv();
    this.scene.environmentIntensity = 0.85;
    this.buildLights();
    this.buildCavern();
    this.scene.add(this.mound);
    this.mound.add(this.coins);
    this.scene.add(this.loose);
    this.scene.add(this.dragon);
    this.scene.add(this.breath);
    this.buildProceduralDragon();
    await this.loadAssets();
    this.resize();
    try {
      const pipeline = new THREE.RenderPipeline(this.renderer);
      const scenePass = pass(this.scene, this.camera);
      const color = scenePass.getTextureNode("output");
      const bloomPass = bloom(color, QUALITY[this.tier].bloom, 0.55, 0.85);
      pipeline.outputNode = color.add(bloomPass);
      this.pipeline = pipeline;
    } catch (err) {
      console.warn("Bloom unavailable, rendering without post.", err);
      this.pipeline = null;
    }
    this.ready = true;
  }

  private buildLights(): void {
    const hemi = new THREE.HemisphereLight(0x3a4a6e, 0x4a3018, 1.05);
    this.scene.add(hemi);
    const moon = new THREE.DirectionalLight(0x8eadd8, 1.55);
    moon.position.set(-8, 22, -16);
    moon.castShadow = QUALITY[this.tier].shadows > 0;
    if (moon.castShadow) {
      const s = QUALITY[this.tier].shadows;
      moon.shadow.mapSize.set(s, s);
      moon.shadow.camera.left = -30;
      moon.shadow.camera.right = 30;
      moon.shadow.camera.top = 30;
      moon.shadow.camera.bottom = -30;
    }
    this.scene.add(moon);
    this.moundLight.position.set(MOUND.x, 4.5, MOUND.z);
    this.scene.add(this.moundLight);
    const mouth = new THREE.PointLight(0x7ea0d8, 6, 18, 1.8);
    mouth.position.set(0, 5, -24);
    this.scene.add(mouth);
  }

  private buildCavern(): void {
    const stone = new THREE.MeshStandardMaterial({ color: 0x1a2133, roughness: 0.92, metalness: 0.04 });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(26, 64), new THREE.MeshStandardMaterial({
      color: 0x232a3c, roughness: 0.82, metalness: 0.08,
    }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Concentric rings so the eye falls on the mound.
    for (let i = 1; i <= 4; i++) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(i * 4.2, i * 4.2 + 0.08, 64),
        new THREE.MeshBasicMaterial({ color: 0x2a3348, side: THREE.DoubleSide }),
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.02;
      this.scene.add(ring);
    }

    const wallMat = new THREE.MeshStandardMaterial({ color: 0x121722, roughness: 0.95, metalness: 0.02 });
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(27, 28.5, 10, 48, 1, true), wallMat);
    wall.position.y = 4.2;
    this.scene.add(wall);

    // South coinfall: dark crescent with a low parapet.
    const chasm = new THREE.Mesh(
      new THREE.CircleGeometry(7.5, 24, Math.PI * 0.15, Math.PI * 0.7),
      new THREE.MeshBasicMaterial({ color: 0x05060a }),
    );
    chasm.rotation.x = -Math.PI / 2;
    chasm.position.set(0, 0.03, 20.5);
    this.scene.add(chasm);
    const parapet = new THREE.Mesh(new THREE.TorusGeometry(16.5, 0.28, 6, 28, Math.PI * 0.7), stone);
    parapet.rotation.x = Math.PI / 2;
    parapet.position.set(0, 0.35, 4);
    this.scene.add(parapet);

    // Throat to the Maw Gate.
    const throat = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.2, 16), stone);
    throat.position.set(0, 0.02, -26);
    this.scene.add(throat);
    const gate = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.45, 8, 20, Math.PI), new THREE.MeshStandardMaterial({ color: 0x2a3348, roughness: 0.7 }));
    gate.position.set(0, 4.2, -33.2);
    this.scene.add(gate);
    const moonGlow = new THREE.Mesh(new THREE.CircleGeometry(3.4, 20), new THREE.MeshBasicMaterial({ color: 0x8fb4e8 }));
    moonGlow.position.set(0, 4.4, -33.6);
    this.scene.add(moonGlow);

    // Pedestals.
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI * 0.15 + (i / 5) * Math.PI * 1.3;
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 1.15, 8), new THREE.MeshStandardMaterial({ color: 0x1c2230, roughness: 0.6, metalness: 0.2 }));
      p.position.set(MOUND.x + Math.cos(a) * 11.2, 0.58, MOUND.z + Math.sin(a) * 9.4);
      p.castShadow = true;
      this.scene.add(p);
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.28), new THREE.MeshStandardMaterial({ color: 0x6a5430, emissive: 0x22180a, roughness: 0.3, metalness: 0.6 }));
      gem.position.set(p.position.x, 1.4, p.position.z);
      gem.name = `pedestal-${i}`;
      this.scene.add(gem);
    }

    // Torches around the ring.
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xff8c24 });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.2;
      const x = Math.cos(a) * 20.5;
      const z = Math.sin(a) * 16.6;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 1.6, 6), stone);
      post.position.set(x, 0.8, z);
      this.scene.add(post);
      const flame = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), flameMat);
      flame.position.set(x, 1.75, z);
      this.scene.add(flame);
      if (i < QUALITY[this.tier].lights) {
        const light = new THREE.PointLight(0xff7b24, 3.2, 11, 2);
        light.position.set(x, 1.9, z);
        this.scene.add(light);
      }
    }

    // Short molten cracks, kept small so they read as floor light rather than streaks.
    const veinMat = new THREE.MeshBasicMaterial({ color: 0xc45112 });
    for (let i = 0; i < 8; i++) {
      const vein = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 1.4), veinMat);
      const a = (i / 8) * Math.PI * 2;
      vein.position.set(Math.cos(a) * 14, 0.03, Math.sin(a) * 11);
      vein.rotation.y = a;
      this.scene.add(vein);
    }

    this.coins.frustumCulled = false;
    this.loose.frustumCulled = false;
    this.rebuildMound(350);
  }

  private rebuildMound(gold: number): void {
    const shape = moundShape(gold);
    const old = this.mound.getObjectByName("shell");
    if (old) this.mound.remove(old);
    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(1, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.52),
      new THREE.MeshStandardMaterial({ color: 0x8a5a12, metalness: 0.7, roughness: 0.45, emissive: 0x3a2208, emissiveIntensity: 0.25 }),
    );
    shell.name = "shell";
    shell.scale.set(shape.radius * 0.7, Math.max(0.2, shape.height * 0.42), shape.radius * 0.7);
    shell.position.set(MOUND.x, 0, MOUND.z);
    shell.receiveShadow = true;
    shell.visible = false;
    this.mound.add(shell);

    const count = QUALITY[this.tier].moundCoins;
    const dummy = this.dummy;
    const layers = Math.max(4, Math.round(shape.height / 0.16));
    let i = 0;
    for (let layer = 0; layer < layers && i < count; layer++) {
      const t = layer / Math.max(1, layers - 1);
      const rMax = shape.radius * (1 - t * 0.82);
      const y = 0.1 + t * shape.height;
      const n = Math.max(1, Math.round((count / layers) * (0.35 + 0.65 * (1 - t))));
      for (let k = 0; k < n && i < count; k++, i++) {
        const theta = k * 2.399963 + layer * 0.7;
        const r = rMax * Math.sqrt((k + 0.5) / n);
        dummy.position.set(MOUND.x + Math.cos(theta) * r, y, MOUND.z + Math.sin(theta) * r);
        dummy.rotation.set(-Math.PI / 2 + ((k % 5) - 2) * 0.1, theta, 0);
        dummy.scale.setScalar(1.85);
        dummy.updateMatrix();
        this.coins.setMatrixAt(i, dummy.matrix);
      }
    }
    this.coins.count = i;
    this.coins.instanceMatrix.needsUpdate = true;
    this.moundLight.intensity = 4 + Math.min(10, gold / 180);
    this.moundLight.distance = 16 + Math.min(14, gold / 200);
  }

  private buildProceduralDragon(): void {
    const scales = new THREE.MeshStandardMaterial({ color: 0x161922, roughness: 0.55, metalness: 0.25 });
    const wing = new THREE.MeshStandardMaterial({ color: 0x6b1814, roughness: 0.6, metalness: 0.05, side: THREE.DoubleSide });
    const horn = new THREE.MeshStandardMaterial({ color: 0xc4b49a, roughness: 0.4, metalness: 0.3 });
    const eye = new THREE.MeshStandardMaterial({ color: 0xffb000, emissive: 0xffb000, emissiveIntensity: 2.2 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xffc837, metalness: 0.95, roughness: 0.25, emissive: 0x5a3208, emissiveIntensity: 0.4 });

    const body = new THREE.Mesh(new THREE.SphereGeometry(1.15, 12, 10), scales);
    body.scale.set(1.7, 0.85, 1.05);
    body.position.y = 1.15;
    body.castShadow = true;
    this.dragon.add(body);

    const chest = new THREE.Mesh(new THREE.SphereGeometry(0.72, 10, 8), gold);
    chest.scale.set(1.1, 0.7, 0.8);
    chest.position.set(0.7, 1.05, 0);
    this.dragon.add(chest);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 1.5, 8), scales);
    neck.position.set(1.35, 1.7, 0);
    neck.rotation.z = -0.9;
    this.dragon.add(neck);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.48, 10, 8), scales);
    head.scale.set(1.35, 0.8, 0.8);
    head.position.set(2.15, 2.15, 0);
    this.dragon.add(head);
    const snout = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.7, 6), scales);
    snout.rotation.z = -Math.PI / 2;
    snout.position.set(2.75, 2.05, 0);
    this.dragon.add(snout);

    for (const side of [-1, 1]) {
      const h = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.85, 5), horn);
      h.position.set(1.95, 2.6, side * 0.22);
      h.rotation.z = -0.5;
      h.rotation.x = side * 0.35;
      this.dragon.add(h);
      const e = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), eye);
      e.position.set(2.35, 2.22, side * 0.28);
      this.dragon.add(e);
      const w = new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.6, 3), wing);
      w.position.set(-0.2, 1.8, side * 1.3);
      w.rotation.x = side * 1.15;
      w.rotation.z = 0.4;
      w.name = side < 0 ? "wingL" : "wingR";
      this.dragon.add(w);
    }

    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.28, 2.8, 7), scales);
    tail.rotation.z = Math.PI / 2;
    tail.position.set(-2.1, 0.85, 0);
    tail.name = "tail";
    this.dragon.add(tail);

    for (const [x, z] of [[0.7, 0.55], [0.7, -0.55], [-0.6, 0.6], [-0.6, -0.6]] as const) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.9, 6), scales);
      leg.position.set(x, 0.45, z);
      this.dragon.add(leg);
    }
    this.dragon.userData.procedural = true;
  }

  private async loadAssets(): Promise<void> {
    const loader = new GLTFLoader();
    const load = async (url: string) => {
      try {
        return await loader.loadAsync(url);
      } catch {
        return null;
      }
    };
    const dragon = await load(`${ASSET}assets/models/dragon.glb`);
    if (dragon) {
      this.dragon.clear();
      const root = dragon.scene;
      root.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        mesh.castShadow = true;
        mesh.frustumCulled = false;
        const src = mesh.material;
        const paint = (m: THREE.Material) => {
          const std = (m as THREE.MeshStandardMaterial).clone();
          const n = (std.name || mesh.name || "").toLowerCase();
          if (n.includes("wing")) {
            std.color.set(0x8a2218);
            std.roughness = 0.55;
            std.metalness = 0.12;
            std.emissive.set(0x3a0806);
            std.emissiveIntensity = 0.35;
          } else if (n.includes("eye")) {
            std.color.set(0xffb000);
            std.emissive.set(0xffb000);
            std.emissiveIntensity = 2.4;
          } else if (n.includes("horn") || n.includes("claw")) {
            std.color.set(0xcbb892);
            std.metalness = 0.35;
            std.roughness = 0.4;
          } else if (n.includes("belly")) {
            std.color.set(0x3a2418);
          } else {
            std.color.set(0x2a3144);
            std.roughness = 0.42;
            std.metalness = 0.4;
            std.emissive.set(0x3a2410);
            std.emissiveIntensity = 0.22;
          }
          return std;
        };
        mesh.material = Array.isArray(src) ? src.map(paint) : paint(src);
      });
      // GLB forward is -Z. Yaw so the snout points +X, matching sim facing 0.
      root.rotation.y = -Math.PI / 2;
      root.scale.setScalar(1.05);
      this.dragon.add(root);
      const crust = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 10, 8),
        new THREE.MeshStandardMaterial({ color: 0xffc837, metalness: 0.95, roughness: 0.22, emissive: 0xff9a1a, emissiveIntensity: 0.45 }),
      );
      crust.name = "goldCrust";
      crust.scale.set(1.3, 0.55, 0.8);
      crust.position.set(0.15, 1.15, 0);
      this.dragon.add(crust);
      this.dragon.userData.procedural = false;
      this.dragon.userData.mixer = new THREE.AnimationMixer(root);
      this.dragon.userData.clips = dragon.animations;
    }
    const map: Record<string, string> = {
      peasant: "Barbarian.glb",
      pilferer: "Rogue_Hooded.glb",
      shieldbearer: "Knight.glb",
      longbowman: "Rogue.glb",
      sapper: "Barbarian.glb",
    };
    for (const [kind, file] of Object.entries(map)) {
      const gltf = await load(`${ASSET}assets/models/${file}`);
      if (gltf) this.templates.set(kind, gltf.scene);
    }
    // Dress the cavern with a few KayKit props if they load.
    for (const [file, x, z, s] of [
      ["column.gltf.glb", -16, -8, 1.4],
      ["column.gltf.glb", 16, -8, 1.4],
      ["column.gltf.glb", -15, 8, 1.4],
      ["column.gltf.glb", 14, 9, 1.4],
      ["chest_gold.glb", -6, 4, 1.2],
      ["banner_red.gltf.glb", 2, -18, 1.6],
    ] as const) {
      const gltf = await load(`${ASSET}assets/dungeon/${file}`);
      if (!gltf) continue;
      const obj = gltf.scene;
      obj.position.set(x, 0, z);
      obj.scale.setScalar(s);
      tintDungeon(obj);
      this.scene.add(obj);
    }
  }

  resize(): void {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  sync(world: World, dt: number): void {
    if (!this.ready) return;
    const vis = visualScale(world);
    this.camDist += (vis.camera - this.camDist) * Math.min(1, dt * 3);
    const d = world.dragon;
    const targetScale = vis.scale * (world.core <= 0 ? 0.85 : 1);
    this.dragon.scale.setScalar(THREE.MathUtils.lerp(this.dragon.scale.x || 1, targetScale, Math.min(1, dt * 6)));
    const crust = this.dragon.getObjectByName("goldCrust");
    if (crust) crust.visible = world.core > 40;
    const perch = moundShape(world.core).height * 0.42;
    this.dragon.position.set(d.x, (d.submerged ? -0.4 : 0) + perch, d.z);
    this.dragon.rotation.y = -d.facing;
    this.dragon.visible = true;

    const wingL = this.dragon.getObjectByName("wingL");
    const wingR = this.dragon.getObjectByName("wingR");
    const flap = Math.sin(world.time * 6) * 0.15;
    if (wingL) wingL.rotation.x = -1.15 + flap;
    if (wingR) wingR.rotation.x = 1.15 - flap;

    this.breath.position.set(d.x + Math.cos(d.facing) * 4.2, 1.4 * vis.scale, d.z + Math.sin(d.facing) * 4.2);
    this.breath.rotation.y = -d.facing;
    (this.breath.material as THREE.MeshBasicMaterial).opacity = d.action === "breath" ? 0.55 : 0;

    // Loose coins.
    let n = 0;
    const cap = QUALITY[this.tier].physicsCoins;
    for (const c of world.coins) {
      if (!c.alive || n >= cap) continue;
      this.dummy.position.set(c.x, c.y, c.z);
      this.dummy.rotation.set(c.age * 6, c.age * 4, 0);
      const s = c.value >= 25 ? 1.6 : c.value >= 5 ? 1.2 : 1;
      this.dummy.scale.setScalar(s);
      this.dummy.updateMatrix();
      this.loose.setMatrixAt(n++, this.dummy.matrix);
    }
    this.loose.count = n;
    this.loose.instanceMatrix.needsUpdate = true;

    this.syncEnemies(world);
    this.syncPedestals(world);

    // Camera: 52 degree pitch, follow dragon, slight pull to the mound.
    const pitch = world.phase === "day" || world.phase === "dawn" ? THREE.MathUtils.degToRad(38) : THREE.MathUtils.degToRad(52);
    const lookX = d.x * 0.85 + MOUND.x * 0.15;
    const lookZ = d.z * 0.85 + MOUND.z * 0.15;
    const dist = world.phase === "day" ? 14 : this.camDist;
    this.shake = Math.max(this.shake, world.shake);
    this.shake = Math.max(0, this.shake - dt * 1.6);
    const sx = (Math.random() - 0.5) * this.shake * 0.6;
    const sy = (Math.random() - 0.5) * this.shake * 0.35;
    this.camera.position.set(
      lookX + sx,
      Math.sin(pitch) * dist + sy,
      lookZ + Math.cos(pitch) * dist,
    );
    this.camera.lookAt(lookX, 1.2, lookZ);

    const shape = moundShape(world.core);
    const shell = this.mound.getObjectByName("shell");
    if (shell) {
      shell.scale.x += (shape.radius - shell.scale.x) * Math.min(1, dt * 3);
      shell.scale.z = shell.scale.x;
      shell.scale.y += (shape.height * 1.15 - shell.scale.y) * Math.min(1, dt * 3);
    }
  }

  private lastGold = -1;
  refreshMound(gold: number): void {
    if (Math.abs(gold - this.lastGold) < 8 && this.lastGold >= 0) return;
    this.lastGold = gold;
    this.rebuildMound(gold);
  }

  private syncEnemies(world: World): void {
    const seen = new Set<number>();
    for (const e of world.enemies) {
      if (!e.alive) continue;
      seen.add(e.id);
      let obj = this.enemies.get(e.id);
      if (!obj) {
        obj = this.makeEnemy(e.kind);
        this.enemies.set(e.id, obj);
        this.scene.add(obj);
      }
      obj.position.set(e.x, 0, e.z);
      obj.rotation.y = -e.facing + Math.PI / 2;
      obj.visible = true;
      const flash = e.statue > 0 ? 1 : e.flash > 0 ? 0.7 : 0;
      obj.traverse((child) => {
        const mesh = child as THREE.Mesh;
        if (!mesh.isMesh) return;
        const mat = mesh.material as THREE.MeshStandardMaterial;
        if (!mat || !("emissive" in mat)) return;
        if (e.statue > 0) {
          mat.color.set(0xffc837);
          mat.metalness = 1;
          mat.roughness = 0.18;
          mat.emissive.set(0xffaa33);
          mat.emissiveIntensity = 0.45 + Math.sin(world.time * 8) * 0.15;
        } else if (flash > 0) {
          mat.emissive.set(0xfff2c8);
          mat.emissiveIntensity = flash;
        }
      });
      const sack = obj.getObjectByName("sack");
      if (sack) {
        const fill = 0.6 + Math.min(1.8, e.sack / 30);
        sack.scale.setScalar(fill);
        sack.visible = e.kind === "pilferer";
      }
    }
    for (const [id, obj] of this.enemies) {
      if (!seen.has(id)) {
        this.scene.remove(obj);
        this.enemies.delete(id);
      }
    }
  }

  private makeEnemy(kind: string): THREE.Object3D {
    const template = this.templates.get(kind);
    const root = new THREE.Group();
    if (template) {
      const cloned = cloneSkinned(template);
      cloned.scale.setScalar(1.15);
      tintAdventurer(cloned, kind);
      root.add(cloned);
    } else {
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.7, 4, 8), new THREE.MeshStandardMaterial({ color: colorFor(kind) }));
      body.position.y = 0.9;
      root.add(body);
    }
    if (kind === "pilferer") {
      const sack = new THREE.Mesh(
        new THREE.SphereGeometry(0.38, 8, 8),
        new THREE.MeshStandardMaterial({ color: 0xc4a15a, emissive: 0x6a4a10, emissiveIntensity: 0.4, roughness: 0.7 }),
      );
      sack.name = "sack";
      sack.position.set(0, 1.15, -0.35);
      root.add(sack);
    }
    if (kind === "peasant") {
      const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.08, 8), new THREE.MeshStandardMaterial({ color: 0xb89b6a }));
      hat.position.y = 1.85;
      root.add(hat);
      const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.6, 5), new THREE.MeshStandardMaterial({ color: 0x8a8f99, metalness: 0.6 }));
      fork.position.set(0.35, 1.1, 0.2);
      root.add(fork);
    }
    if (kind === "shieldbearer") {
      const shield = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.15, 0.7), new THREE.MeshStandardMaterial({ color: 0x2563eb, metalness: 0.5, roughness: 0.4 }));
      shield.position.set(0.45, 1.0, 0);
      root.add(shield);
    }
    if (kind === "longbowman") {
      const bow = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.035, 5, 12, Math.PI), new THREE.MeshStandardMaterial({ color: 0x0d9488 }));
      bow.position.set(0.4, 1.15, 0);
      bow.rotation.y = Math.PI / 2;
      root.add(bow);
    }
    if (kind === "sapper") {
      const keg = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.5, 8), new THREE.MeshStandardMaterial({ color: 0xdc2626 }));
      keg.position.set(0, 1.7, -0.15);
      root.add(keg);
    }
    return root;
  }

  private syncPedestals(world: World): void {
    world.pedestals.forEach((id, i) => {
      const gem = this.scene.getObjectByName(`pedestal-${i}`) as THREE.Mesh | undefined;
      if (!gem) return;
      const mat = gem.material as THREE.MeshStandardMaterial;
      if (id) {
        mat.color.set(0xffc837);
        mat.emissive.set(0xffaa33);
        mat.emissiveIntensity = 0.8;
      }
    });
  }

  project(x: number, y: number, z: number): { x: number; y: number } | null {
    const v = new THREE.Vector3(x, y, z).project(this.camera);
    if (v.z > 1) return null;
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    return { x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h };
  }

  aimPoint(ndcX: number, ndcY: number): { x: number; z: number } {
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const hit = new THREE.Vector3();
    ray.ray.intersectPlane(plane, hit);
    return { x: hit.x, z: hit.z };
  }

  render(): void {
    if (this.pipeline) this.pipeline.render();
    else this.renderer.render(this.scene, this.camera);
  }

  thiefMarkers(world: World): { x: number; z: number; sack: number }[] {
    return fleeingThieves(world).map((e) => ({ x: e.x, z: e.z, sack: Math.round(e.sack) }));
  }
}

function makeCavernEnv(): THREE.Texture {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 32;
  const g = c.getContext("2d")!;
  const grd = g.createLinearGradient(0, 0, 0, 32);
  grd.addColorStop(0, "#8aa4d4");
  grd.addColorStop(0.45, "#2a3348");
  grd.addColorStop(0.7, "#6a3a12");
  grd.addColorStop(1, "#ffc837");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 32);
  g.fillStyle = "#fff1c2";
  g.fillRect(8, 18, 18, 8);
  g.fillRect(40, 16, 14, 10);
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function coinGeometry(): THREE.BufferGeometry {
  const geo = new THREE.CylinderGeometry(0.22, 0.22, 0.06, 8);
  geo.rotateX(Math.PI / 2);
  return geo;
}

function goldMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: 0xffc837,
    metalness: 0.92,
    roughness: 0.22,
    emissive: 0xff9a1a,
    emissiveIntensity: 0.55,
  });
}

function colorFor(kind: string): number {
  if (kind === "pilferer") return 0x22c55e;
  if (kind === "shieldbearer") return 0x2563eb;
  if (kind === "longbowman") return 0x0d9488;
  if (kind === "sapper") return 0xdc2626;
  return 0xb89b6a;
}

function tintAdventurer(root: THREE.Object3D, kind: string): void {
  const tint = new THREE.Color(colorFor(kind));
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.castShadow = true;
    const src = mesh.material;
    const apply = (m: THREE.Material) => {
      const std = m as THREE.MeshStandardMaterial;
      if (!std.color) return m;
      const cloned = std.clone();
      cloned.color.lerp(tint, 0.28);
      cloned.roughness = Math.min(cloned.roughness ?? 0.7, 0.75);
      return cloned;
    };
    mesh.material = Array.isArray(src) ? src.map(apply) : apply(src);
  });
}

function tintDungeon(root: THREE.Object3D): void {
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    const src = mesh.material as THREE.MeshStandardMaterial;
    if (src?.color) {
      const cloned = src.clone();
      cloned.color.multiplyScalar(0.55);
      cloned.color.lerp(new THREE.Color(0x1a2133), 0.35);
      mesh.material = cloned;
    }
  });
}

export function detectTier(): QualityTier {
  const touch = matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 1;
  const mobile = touch && Math.min(window.innerWidth, window.innerHeight) < 900;
  if (mobile) return "medium";
  return "high";
}

export { CHAMBER };
