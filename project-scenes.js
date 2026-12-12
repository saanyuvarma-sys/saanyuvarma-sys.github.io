import * as THREE from 'https://unpkg.com/three@0.164.1/build/three.module.js';
import { GLTFLoader } from 'https://unpkg.com/three@0.164.1/examples/jsm/loaders/GLTFLoader.js';

/* ==========================================================================
   SELF-CONTAINED PHOTOREALISTIC 3D STUDIO LIGHTING & PBR PIPELINE
   ========================================================================== */

// Build an authentic HDR studio environment map for realistic reflections
function createStudioEnvironment(renderer) {
  const envScene = new THREE.Scene();

  // Subtle ambient hemisphere
  const hemi = new THREE.HemisphereLight(0xffffff, 0x18241b, 2.0);
  envScene.add(hemi);

  // Overhead softbox light panel
  const topLight = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 8),
    new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
  );
  topLight.rotation.x = Math.PI / 2;
  topLight.position.set(0, 5, 0);
  envScene.add(topLight);

  // Warm key softbox (front-right)
  const keySoftbox = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 6),
    new THREE.MeshBasicMaterial({ color: 0xffeed5, side: THREE.DoubleSide })
  );
  keySoftbox.position.set(5, 3, 4);
  keySoftbox.lookAt(0, 0, 0);
  envScene.add(keySoftbox);

  // Cool fill softbox (front-left)
  const fillSoftbox = new THREE.Mesh(
    new THREE.PlaneGeometry(5, 5),
    new THREE.MeshBasicMaterial({ color: 0xdff0db, side: THREE.DoubleSide })
  );
  fillSoftbox.position.set(-5, 2.5, 3);
  fillSoftbox.lookAt(0, 0, 0);
  envScene.add(fillSoftbox);

  // Electric lime accent rim panel (back-left)
  const rimSoftbox = new THREE.Mesh(
    new THREE.PlaneGeometry(4, 5),
    new THREE.MeshBasicMaterial({ color: 0xc8f169, side: THREE.DoubleSide })
  );
  rimSoftbox.position.set(-3.5, 2.5, -4);
  rimSoftbox.lookAt(0, 0, 0);
  envScene.add(rimSoftbox);

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();
  const envTexture = pmremGenerator.fromScene(envScene, 0.04).texture;
  pmremGenerator.dispose();
  return envTexture;
}

// Generate realistic soft radial ambient occlusion contact shadow
function createRadialShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, 'rgba(16, 21, 18, 0.58)');
  grad.addColorStop(0.25, 'rgba(16, 21, 18, 0.38)');
  grad.addColorStop(0.6, 'rgba(16, 21, 18, 0.12)');
  grad.addColorStop(1, 'rgba(16, 21, 18, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

const sharedShadowTexture = createRadialShadowTexture();

/* --------------------------------------------------------------------------
   PROCEDURAL HIGH-REALISM HARDWARE ASSETS FOR PROJECT DOMAIN ACCURACY
   -------------------------------------------------------------------------- */

// Laser-etched MPU-6050 QFN-24 chip package top texture
function createMpu6050ChipTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Matte epoxy charcoal surface
  ctx.fillStyle = '#141618';
  ctx.fillRect(0, 0, 512, 512);

  // Pin 1 circular orientation index (gold dot)
  ctx.fillStyle = '#e6c364';
  ctx.beginPath();
  ctx.arc(64, 64, 20, 0, Math.PI * 2);
  ctx.fill();

  // InvenSense Brand Logo Mark
  ctx.strokeStyle = '#d4d8cc';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(256, 170, 48, 0.2 * Math.PI, 1.8 * Math.PI);
  ctx.stroke();

  // Laser-etched typography
  ctx.fillStyle = '#e2e6d8';
  ctx.textAlign = 'center';
  ctx.font = 'bold 54px monospace';
  ctx.fillText('MPU-6050', 256, 276);

  ctx.font = '500 32px monospace';
  ctx.fillStyle = '#b4b8a8';
  ctx.fillText('INVENSENSE', 256, 335);

  ctx.font = '400 24px monospace';
  ctx.fillStyle = '#8f9485';
  ctx.fillText('6-DoF I2C 0x68', 256, 385);
  ctx.fillText('2026 TAIWAN', 256, 425);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Silkscreen coordinate axes decal for MPU6050 breakout PCB
function createMpu6050SilkscreenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';

  // X Axis Arrow (Pointing Right)
  const cx = 170;
  const cy = 340;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + 120, cy);
  ctx.stroke();
  // Arrowhead
  ctx.beginPath();
  ctx.moveTo(cx + 120, cy - 18);
  ctx.lineTo(cx + 148, cy);
  ctx.lineTo(cx + 120, cy + 18);
  ctx.fill();
  ctx.font = 'bold 36px monospace';
  ctx.fillText('+X', cx + 160, cy + 12);

  // Y Axis Arrow (Pointing Up)
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx, cy - 120);
  ctx.stroke();
  // Arrowhead
  ctx.beginPath();
  ctx.moveTo(cx - 18, cy - 120);
  ctx.lineTo(cx, cy - 148);
  ctx.lineTo(cx + 18, cy - 120);
  ctx.fill();
  ctx.fillText('+Y', cx - 24, cy - 160);

  // Z Axis Rotational Circle (+Z Arc)
  ctx.beginPath();
  ctx.arc(cx, cy, 54, -0.2 * Math.PI, 1.4 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx + 42, cy - 42);
  ctx.lineTo(cx + 62, cy - 20);
  ctx.lineTo(cx + 30, cy - 15);
  ctx.fill();
  ctx.fillText('+Z', cx - 50, cy + 45);

  // Board Model Marking
  ctx.font = 'bold 30px monospace';
  ctx.fillText('GY-521', 340, 140);
  ctx.font = '500 22px monospace';
  ctx.fillText('MPU-6050', 340, 180);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Build 3D MPU-6050 6-DoF sensor module for JointSense (Card 01)
function createMpu6050Module() {
  const mpuGroup = new THREE.Group();
  mpuGroup.name = 'mpu6050_custom_assembly';

  // 1. Silkscreen decal on PCB surface
  const silkTex = createMpu6050SilkscreenTexture();
  const silkPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.012, 0.010),
    new THREE.MeshBasicMaterial({
      map: silkTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.95
    })
  );
  silkPlane.rotation.x = -Math.PI / 2;
  silkPlane.position.set(0, 0.00008, 0);
  mpuGroup.add(silkPlane);

  // 2. QFN-24 IMU Chip package (4x4mm in relative scale)
  const chipTex = createMpu6050ChipTexture();
  const chipMat = new THREE.MeshStandardMaterial({
    map: chipTex,
    roughness: 0.58,
    metalness: 0.06,
    envMapIntensity: 1.2
  });
  const sideMat = new THREE.MeshStandardMaterial({
    color: 0x161819,
    roughness: 0.75,
    metalness: 0.04
  });

  const chipBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.005, 0.0009, 0.005),
    [sideMat, sideMat, chipMat, sideMat, sideMat, sideMat]
  );
  chipBox.position.set(0.0008, 0.0005, 0);
  chipBox.castShadow = true;
  mpuGroup.add(chipBox);

  // 3. Gold edge castellation solder pins around QFN package (24 pins)
  const goldPinMat = new THREE.MeshStandardMaterial({
    color: 0xe6c364,
    metalness: 0.96,
    roughness: 0.18,
    envMapIntensity: 2.0
  });

  const pinGeom = new THREE.BoxGeometry(0.00045, 0.0003, 0.00075);
  for (let i = 0; i < 6; i++) {
    const offset = (i - 2.5) * 0.00075;
    // North edge
    const pN = new THREE.Mesh(pinGeom, goldPinMat);
    pN.position.set(0.0008 + offset, 0.0002, -0.0026);
    mpuGroup.add(pN);

    // South edge
    const pS = new THREE.Mesh(pinGeom, goldPinMat);
    pS.position.set(0.0008 + offset, 0.0002, 0.0026);
    mpuGroup.add(pS);

    // West edge
    const pW = new THREE.Mesh(new THREE.BoxGeometry(0.00075, 0.0003, 0.00045), goldPinMat);
    pW.position.set(0.0008 - 0.0026, 0.0002, offset);
    mpuGroup.add(pW);

    // East edge
    const pE = new THREE.Mesh(new THREE.BoxGeometry(0.00075, 0.0003, 0.00045), goldPinMat);
    pE.position.set(0.0008 + 0.0026, 0.0002, offset);
    mpuGroup.add(pE);
  }

  // 4. SOT-23-5 LDO Voltage Regulator (KB33)
  const regBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.0022, 0.0007, 0.0016),
    new THREE.MeshStandardMaterial({ color: 0x1f2324, roughness: 0.65, metalness: 0.08 })
  );
  regBody.position.set(-0.0042, 0.0004, -0.0022);
  mpuGroup.add(regBody);

  // 5. Ceramic Capacitors (0603 size with silver solder terminations)
  const capBodyMat = new THREE.MeshStandardMaterial({ color: 0xbf9b68, roughness: 0.45, metalness: 0.1 });
  const solderCapMat = new THREE.MeshStandardMaterial({ color: 0xd8dde2, roughness: 0.22, metalness: 0.94 });
  const capGeom = new THREE.BoxGeometry(0.0016, 0.0006, 0.0009);

  const cap1 = new THREE.Mesh(capGeom, [solderCapMat, solderCapMat, capBodyMat, capBodyMat, capBodyMat, capBodyMat]);
  cap1.position.set(-0.0042, 0.00035, 0.0018);
  mpuGroup.add(cap1);

  const cap2 = new THREE.Mesh(capGeom, [solderCapMat, solderCapMat, capBodyMat, capBodyMat, capBodyMat, capBodyMat]);
  cap2.position.set(0.0046, 0.00035, -0.0032);
  mpuGroup.add(cap2);

  // 6. Power SMD LED (Emerald Green)
  const ledLens = new THREE.Mesh(
    new THREE.BoxGeometry(0.0012, 0.0006, 0.0008),
    new THREE.MeshStandardMaterial({
      color: 0x39ff14,
      emissive: 0x39ff14,
      emissiveIntensity: 1.8,
      roughness: 0.2,
      metalness: 0.1
    })
  );
  ledLens.position.set(-0.0042, 0.00035, 0.0036);
  mpuGroup.add(ledLens);

  return mpuGroup;
}

// Build 3D Nirikshan Ambient Desk Light Fixture for Card 03
function createNirikshanDeskLight() {
  const fixtureGroup = new THREE.Group();
  fixtureGroup.name = 'nirikshan_desk_light_fixture';

  // 1. Brushed metal collar/bezel
  const bezelGeom = new THREE.CylinderGeometry(0.0042, 0.0048, 0.0022, 28);
  const bezelMat = new THREE.MeshStandardMaterial({
    color: 0x2b3130,
    metalness: 0.94,
    roughness: 0.22,
    envMapIntensity: 2.0
  });
  const bezel = new THREE.Mesh(bezelGeom, bezelMat);
  bezel.position.set(0, 0.0011, 0);
  bezel.castShadow = true;
  fixtureGroup.add(bezel);

  // 2. Frosted polycarbonate diffuser dome
  const domeGeom = new THREE.SphereGeometry(0.0038, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2);
  const domeMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.25,
    metalness: 0.05,
    transparent: true,
    opacity: 0.94,
    emissive: 0x39ff14,
    emissiveIntensity: 2.2,
    envMapIntensity: 1.5
  });
  const dome = new THREE.Mesh(domeGeom, domeMat);
  dome.position.set(0, 0.0022, 0);
  dome.castShadow = true;
  fixtureGroup.add(dome);

  // 3. Internal high-intensity LED core
  const coreGeom = new THREE.SphereGeometry(0.0015, 16, 16);
  const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const core = new THREE.Mesh(coreGeom, coreMat);
  core.position.set(0, 0.0028, 0);
  fixtureGroup.add(core);

  // 4. Volumetric dynamic PointLight that illuminates the 3D board
  const slaPointLight = new THREE.PointLight(0x39ff14, 3.2, 0.12, 1.8);
  slaPointLight.position.set(0, 0.006, 0);
  fixtureGroup.add(slaPointLight);

  return { fixtureGroup, domeMat, slaPointLight };
}

/* --------------------------------------------------------------------------
   3D CARD STAGES INITIALIZATION PIPELINE
   -------------------------------------------------------------------------- */

const configs = [
  {
    id: '01',
    selector: '.visual-sensor',
    modelPath: 'models/dht11-sensor.glb',
    targetSize: 3.15,
    baseRot: [-0.34, -0.42, 0.08],
    basePos: [0, 0.22, 0],
    floatAmp: 0.03,
    floatSpeed: 1.2,
    rimColor: 0xc8f169,
    rimIntensity: 6.0,
    shadowScale: 3.4
  },
  {
    id: '02',
    selector: '.visual-wave',
    modelPath: 'models/oscilloscope.glb',
    targetSize: 3.45,
    baseRot: [0.12, -0.32, 0.0],
    basePos: [0, 0.15, 0],
    floatAmp: 0.025,
    floatSpeed: 1.0,
    rimColor: 0x9cb594,
    rimIntensity: 5.2,
    shadowScale: 4.2,
    hasCrtTexture: true
  },
  {
    id: '03',
    selector: '.visual-code',
    modelPath: 'models/uno-board.glb',
    targetSize: 3.25,
    baseRot: [-0.46, -0.32, 0.05],
    basePos: [0, 0.21, 0],
    floatAmp: 0.03,
    floatSpeed: 1.15,
    rimColor: 0xc8f169,
    rimIntensity: 6.2,
    shadowScale: 3.6
  }
];

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const loader = new GLTFLoader();

configs.forEach((cfg) => {
  const host = document.querySelector(cfg.selector);
  if (!host) return;

  const plate = host.querySelector('.visual-plate') || host;

  // Create stage container
  const stage = document.createElement('div');
  stage.className = 'webgl-card-stage';
  plate.appendChild(stage);

  // Tactile interaction hint
  const hint = document.createElement('span');
  hint.className = 'stage-3d-hint';
  hint.textContent = '3D • DRAG TO ROTATE';
  plate.appendChild(hint);

  // WebGL Renderer with ACES Filmic tone mapping
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;
  stage.appendChild(renderer.domElement);

  // Scene & Photorealistic Studio Lighting Environment
  const scene = new THREE.Scene();
  scene.environment = createStudioEnvironment(renderer);

  // Telephoto camera (product photography focal length)
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  camera.position.set(0, 1.5, 7.2);
  camera.lookAt(0, 0.1, 0);

  // Key Spotlight
  const keyLight = new THREE.DirectionalLight(0xfff5e6, 3.8);
  keyLight.position.set(5.0, 7.5, 5.5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 1024;
  keyLight.shadow.mapSize.height = 1024;
  keyLight.shadow.bias = -0.0008;
  scene.add(keyLight);

  // Fill Light
  const fillLight = new THREE.DirectionalLight(0xd9ecd6, 1.3);
  fillLight.position.set(-4.5, 2.5, 4.0);
  scene.add(fillLight);

  // Electric Lime Edge Rim Light
  const rimLight = new THREE.PointLight(cfg.rimColor, cfg.rimIntensity, 10, 1.8);
  rimLight.position.set(-3.2, 2.0, -2.8);
  scene.add(rimLight);

  // State variables
  let pivot = null;
  let crtTexture = null;
  let deskLightObjects = null;
  let isVisible = true;
  let isDragging = false;
  let dragStart = { x: 0, y: 0 };
  let currentDragRot = { x: 0, y: 0 };
  let pointerParallax = { x: 0, y: 0 };
  let scrollDeltaRot = { x: 0, y: 0 };

  // Setup live CRT texture for oscilloscope screen
  if (cfg.hasCrtTexture) {
    const scopeCanvas = document.getElementById('scope-canvas');
    if (scopeCanvas) {
      crtTexture = new THREE.CanvasTexture(scopeCanvas);
      crtTexture.colorSpace = THREE.SRGBColorSpace;
    }
  }

  // Load Model with Geometric Centering & Domain Customization
  loader.load(
    cfg.modelPath,
    (gltf) => {
      const model = gltf.scene;

      // Card 01 Specific: Transform DHT11 model into authentic MPU6050 6-DoF sensor
      if (cfg.id === '01') {
        const housing = model.getObjectByName('DHT11 sensor housing');
        if (housing) housing.visible = false;

        // Add precision MPU6050 module on breakout board surface
        const mpu = createMpu6050Module();
        mpu.position.set(0.0055, 0.0041, 0);
        model.add(mpu);
      }

      // Card 03 Specific: Add Nirikshan Ambient Desk Light Fixture
      if (cfg.id === '03') {
        deskLightObjects = createNirikshanDeskLight();
        deskLightObjects.fixtureGroup.position.set(-0.006, 0.0046, -0.012);
        model.add(deskLightObjects.fixtureGroup);
      }

      // Exact bounding box of geometry
      const box = new THREE.Box3().setFromObject(model);
      const center = new THREE.Vector3();
      box.getCenter(center);
      const size = new THREE.Vector3();
      box.getSize(size);
      const maxDim = Math.max(size.x, size.y, size.z);

      // Create pivot group
      pivot = new THREE.Group();
      scene.add(pivot);

      // Center model so pivot origin (0, 0, 0) is EXACT geometric center
      model.position.set(-center.x, -center.y, -center.z);

      // Scale model uniformly
      const scale = cfg.targetSize / maxDim;
      pivot.scale.setScalar(scale);
      pivot.add(model);

      // Base position & orientation
      pivot.position.set(...cfg.basePos);
      pivot.rotation.set(...cfg.baseRot);

      // Radial contact shadow
      const floorY = cfg.basePos[1] - (size.y * scale) / 2 - 0.05;
      const contactShadow = new THREE.Mesh(
        new THREE.PlaneGeometry(cfg.shadowScale, cfg.shadowScale),
        new THREE.MeshBasicMaterial({
          map: sharedShadowTexture,
          transparent: true,
          depthWrite: false,
          opacity: 0.88
        })
      );
      contactShadow.rotation.x = -Math.PI / 2;
      contactShadow.position.y = floorY;
      scene.add(contactShadow);

      // PBR Material Enhancement for Hyper-Realism
      model.traverse((node) => {
        if (node.isMesh) {
          node.castShadow = true;
          node.receiveShadow = true;

          const mat = node.material;
          if (mat) {
            mat.envMapIntensity = 1.4;

            const nodeName = node.name.toLowerCase();
            const matName = (mat.name || '').toLowerCase();

            // Metallic elements (pins, USB shell, solder points, knobs, jacks)
            if (
              matName.includes('metal') ||
              matName.includes('brass') ||
              matName.includes('aluminum') ||
              matName.includes('tin') ||
              nodeName.includes('usb') ||
              nodeName.includes('pin') ||
              nodeName.includes('header') ||
              nodeName.includes('lead') ||
              nodeName.includes('solder')
            ) {
              mat.metalness = 0.95;
              mat.roughness = 0.18;
              mat.envMapIntensity = 1.8;
            } else if (matName.includes('pcb') || matName.includes('green') || matName.includes('silkscreen')) {
              // PCB substrate
              mat.roughness = 0.35;
              mat.metalness = 0.08;
              mat.envMapIntensity = 1.15;
            } else if (nodeName.includes('controller') || nodeName.includes('ic_black') || matName.includes('black')) {
              // Molded epoxy IC chips
              mat.roughness = 0.72;
              mat.metalness = 0.05;
            }

            // Oscilloscope screen planar UV mapping + live glowing waveform
            if (cfg.hasCrtTexture && crtTexture && node.name === 'signal-oscilloscope_2') {
              if (!node.geometry.attributes.uv && node.geometry.attributes.position) {
                const pos = node.geometry.attributes.position;
                const count = pos.count;
                const uvs = new Float32Array(count * 2);
                let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
                for (let i = 0; i < count; i++) {
                  const x = pos.getX(i);
                  const y = pos.getY(i);
                  if (x < minX) minX = x;
                  if (x > maxX) maxX = x;
                  if (y < minY) minY = y;
                  if (y > maxY) maxY = y;
                }
                const spanX = maxX - minX || 1;
                const spanY = maxY - minY || 1;
                for (let i = 0; i < count; i++) {
                  uvs[i * 2] = (pos.getX(i) - minX) / spanX;
                  uvs[i * 2 + 1] = (pos.getY(i) - minY) / spanY;
                }
                node.geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
              }

              node.material = new THREE.MeshStandardMaterial({
                map: crtTexture,
                emissive: 0x39ff14,
                emissiveMap: crtTexture,
                emissiveIntensity: 1.25,
                roughness: 0.1,
                metalness: 0.12,
                envMapIntensity: 1.4
              });
            }

            // Oscilloscope screen glass cover
            if (cfg.hasCrtTexture && node.name === 'signal-oscilloscope_3') {
              node.material = new THREE.MeshStandardMaterial({
                color: 0x16241a,
                transparent: true,
                opacity: 0.18,
                roughness: 0.05,
                metalness: 0.15,
                envMapIntensity: 2.0
              });
            }
          }
        }
      });

      // Smoothly transition from fallback image to 3D model
      plate.classList.add('stage-3d-ready');
    },
    undefined,
    (err) => {
      console.warn(`Could not load 3D model ${cfg.modelPath}:`, err);
    }
  );

  // Resize observer
  const resize = () => {
    const rect = stage.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();
    renderer.setSize(rect.width, rect.height, false);
  };
  new ResizeObserver(resize).observe(stage);
  resize();

  // Visibility observer
  if ('IntersectionObserver' in window) {
    const visObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          isVisible = e.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    visObserver.observe(host);
  }

  // Pointer drag & tilt interaction
  stage.addEventListener('pointerdown', (e) => {
    isDragging = true;
    dragStart.x = e.clientX;
    dragStart.y = e.clientY;
    stage.classList.add('is-dragging');
    hint.classList.add('has-interacted');
  });

  window.addEventListener('pointerup', () => {
    if (isDragging) {
      isDragging = false;
      stage.classList.remove('is-dragging');
    }
  });

  host.addEventListener('pointermove', (e) => {
    const rect = host.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    if (isDragging) {
      const dx = (e.clientX - dragStart.x) * 0.007;
      const dy = (e.clientY - dragStart.y) * 0.007;
      currentDragRot.y += dx;
      currentDragRot.x += dy;
      dragStart.x = e.clientX;
      dragStart.y = e.clientY;
    } else {
      pointerParallax.x = nx * 0.38;
      pointerParallax.y = -ny * 0.24;
    }
  });

  host.addEventListener('pointerleave', () => {
    pointerParallax.x = 0;
    pointerParallax.y = 0;
  });

  // Scroll Parallax Update
  function updateScrollParallax() {
    const rect = host.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = (vh / 2 - (rect.top + rect.height / 2)) / vh;
    scrollDeltaRot.y = progress * 0.45;
    scrollDeltaRot.x = progress * -0.18;
  }
  window.addEventListener('scroll', updateScrollParallax, { passive: true });
  updateScrollParallax();

  // 60FPS Render Loop
  const clock = new THREE.Clock();
  const render = () => {
    requestAnimationFrame(render);
    if (!isVisible || !pivot) return;

    const time = clock.getElapsedTime();

    // Update CRT canvas texture
    if (crtTexture) {
      crtTexture.needsUpdate = true;
    }

    // Card 03: Synchronize Nirikshan Ambient Desk Light with live SLA state
    if (cfg.id === '03' && deskLightObjects && window.__nirikshanSLA) {
      const slaState = window.__nirikshanSLA.stateIndex;
      const { domeMat, slaPointLight } = deskLightObjects;

      if (slaState === 0) {
        // Normal (Tranquil Green)
        domeMat.emissive.setHex(0x39ff14);
        domeMat.emissiveIntensity = 2.2;
        slaPointLight.color.setHex(0x39ff14);
        slaPointLight.intensity = 2.8;
      } else if (slaState === 1) {
        // Warning (Alert Amber)
        domeMat.emissive.setHex(0xffaa00);
        domeMat.emissiveIntensity = 2.8;
        slaPointLight.color.setHex(0xffaa00);
        slaPointLight.intensity = 3.8;
      } else {
        // Critical (Emergency Crimson Strobe)
        const strobe = (Math.sin(time * 12.0) + 1.0) * 0.5;
        domeMat.emissive.setHex(0xff2a20);
        domeMat.emissiveIntensity = 1.4 + strobe * 3.5;
        slaPointLight.color.setHex(0xff2a20);
        slaPointLight.intensity = 1.8 + strobe * 5.5;
      }
    }

    // Card 01: Biomechanical Flexion coupling from JointSense
    let dynamicFlexPitch = 0;
    if (cfg.id === '01' && window.__jointSenseState) {
      const flexDeltaDeg = window.__jointSenseState.angle - 38.4;
      dynamicFlexPitch = THREE.MathUtils.degToRad(flexDeltaDeg * 0.85);
    }

    // Subtle natural floating
    if (!reduceMotion) {
      pivot.position.y = cfg.basePos[1] + Math.sin(time * cfg.floatSpeed) * cfg.floatAmp;
    }

    // Target rotation: base + drag + scroll-tied tilt + hover parallax + dynamic flexion
    const targetRotX = cfg.baseRot[0] + currentDragRot.x + scrollDeltaRot.x + pointerParallax.y + dynamicFlexPitch;
    const targetRotY = cfg.baseRot[1] + currentDragRot.y + scrollDeltaRot.y + pointerParallax.x;

    // Smooth inertia interpolation
    pivot.rotation.x += (targetRotX - pivot.rotation.x) * 0.08;
    pivot.rotation.y += (targetRotY - pivot.rotation.y) * 0.08;

    // Decay drag inertia when released
    if (!isDragging) {
      currentDragRot.x *= 0.94;
      currentDragRot.y *= 0.94;
    }

    renderer.render(scene, camera);
  };
  render();
});
