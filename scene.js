import * as THREE from 'https://unpkg.com/three@0.164.1/build/three.module.js';

const stage = document.querySelector('#pcb-stage');

if (stage && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(8.8, 7.1, 12.4);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  stage.appendChild(renderer.domElement);

  const board = new THREE.Group();
  board.rotation.set(-0.42, -0.28, 0.02);
  board.position.y = -0.1;
  board.userData.baseY = -0.1;
  scene.add(board);
  let activeObject = board;

  const makeMaterial = (color, metalness = 0, roughness = 0.6) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
  const green = makeMaterial(0x1d5b44, 0.18, 0.36);
  const dark = makeMaterial(0x101612, 0.08, 0.38);
  const chipGreen = makeMaterial(0xaed668, 0.08, 0.42);
  const gold = makeMaterial(0xd9a737, 0.82, 0.22);
  const silver = makeMaterial(0xaeb5ae, 0.9, 0.2);
  const ceramic = makeMaterial(0xa99a78, 0.04, 0.7);
  const lime = new THREE.MeshStandardMaterial({ color: 0xb7f568, emissive: 0x7fbf2d, emissiveIntensity: 2.3, roughness: 0.3 });

  const addBox = (size, material, position, radius = 0) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
    mesh.position.set(...position);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    board.add(mesh);
    return mesh;
  };

  addBox([6.2, 0.28, 4.35], green, [0, 0, 0]);
  addBox([4.7, 0.13, 0.12], gold, [0, 0.17, -1.25]);
  addBox([3.8, 0.13, 0.12], gold, [-0.55, 0.17, 1.28]);

  const chip = addBox([2.05, 0.34, 1.82], chipGreen, [0.02, 0.38, 0.02]);
  const chipTop = addBox([1.82, 0.025, 1.58], makeMaterial(0xc3ee7c, 0.02, 0.46), [0.02, 0.565, 0.02]);
  chipTop.rotation.y = 0.04;

  const pinGeometry = new THREE.BoxGeometry(0.09, 0.11, 0.28);
  for (let i = 0; i < 15; i += 1) {
    [-1, 1].forEach((side) => {
      const pin = new THREE.Mesh(pinGeometry, gold);
      pin.position.set(side * 1.18, 0.26, -0.78 + i * 0.112);
      pin.castShadow = true;
      board.add(pin);
    });
  }

  const header = (x, z, count) => {
    for (let i = 0; i < count; i += 1) {
      const base = addBox([0.22, 0.18, 0.25], dark, [x, 0.27, z + i * 0.34]);
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.65, 8), gold);
      pin.position.set(x, 0.64, z + i * 0.34);
      pin.castShadow = true;
      board.add(pin);
      base.rotation.y = 0.1;
    }
  };
  header(-2.4, -1.45, 8);
  header(2.4, -1.45, 8);

  const usb = addBox([0.93, 0.49, 0.82], silver, [-2.65, 0.4, 0.92]);
  usb.rotation.y = -0.05;
  addBox([0.56, 0.05, 0.35], dark, [-2.66, 0.67, 0.92]);

  const sensor = addBox([0.92, 0.38, 0.8], silver, [2.06, 0.42, 0.95]);
  const sensorFace = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.025, 32), dark);
  sensorFace.rotation.x = Math.PI / 2;
  sensorFace.position.set(2.06, 0.43, 1.37);
  board.add(sensorFace);

  [[-1.7, -0.75], [-1.34, 0.82], [1.45, -0.88], [1.52, 0.25], [0.88, 1.15]].forEach(([x, z], index) => {
    const cap = addBox([0.34, 0.21, 0.24], ceramic, [x, 0.27, z]);
    cap.rotation.y = index * 0.27;
  });

  const led = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), lime);
  led.position.set(-2.02, 0.35, 1.4);
  board.add(led);

  const traceMaterial = new THREE.MeshStandardMaterial({ color: 0xb8a340, metalness: 0.65, roughness: 0.25 });
  const trace = (points) => {
    const curve = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0.2, z)));
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.025, 6, false), traceMaterial);
    board.add(mesh);
  };
  trace([[-2.15, 1.38], [-1.45, 1.38], [-1.1, 0.88], [-1.1, 0.66]]);
  trace([[1.82, 0.7], [1.4, 0.7], [1.1, 0.28], [1.05, 0.1]]);
  trace([[-2.42, -0.7], [-1.7, -0.7], [-1.42, -0.22], [-1.1, -0.22]]);
  trace([[2.42, -0.95], [1.7, -0.95], [1.26, -0.47], [1.12, -0.47]]);

  [[-2.65, -1.63], [2.65, -1.63], [-2.65, 1.63], [2.65, 1.63]].forEach(([x, z]) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.07, 12, 24), gold);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(x, 0.18, z);
    board.add(ring);
  });

  scene.add(new THREE.HemisphereLight(0xe5f5cb, 0x08100c, 2.3));
  const key = new THREE.DirectionalLight(0xffe5a1, 4.2);
  key.position.set(4.5, 7, 4);
  key.castShadow = true;
  scene.add(key);
  const rim = new THREE.PointLight(0x8eea74, 12, 16, 2);
  rim.position.set(-4, 2.4, -3);
  scene.add(rim);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ color: 0x000000, opacity: 0.4 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.45;
  floor.receiveShadow = true;
  scene.add(floor);

  const pointer = { x: 0, y: 0 };
  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    pointer.x = (event.clientX - rect.left) / rect.width - 0.5;
    pointer.y = (event.clientY - rect.top) / rect.height - 0.5;
  });
  stage.addEventListener('pointerleave', () => { pointer.x = 0; pointer.y = 0; });

  const resize = () => {
    const { width, height } = stage.getBoundingClientRect();
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };
  new ResizeObserver(resize).observe(stage);
  resize();

  const clock = new THREE.Clock();
  const animate = () => {
    const time = clock.getElapsedTime();
    activeObject.rotation.y += ((-0.58 + pointer.x * 0.45) - activeObject.rotation.y) * 0.045;
    activeObject.rotation.x += ((-0.44 - pointer.y * 0.18) - activeObject.rotation.x) * 0.045;
    activeObject.position.y = activeObject.userData.baseY + Math.sin(time * 0.75) * 0.08;
    led.material.emissiveIntensity = 1.65 + Math.sin(time * 2.8) * 0.65;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  };
  animate();
}
