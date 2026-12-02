import * as THREE from 'three';

// Globo de transações: nós na superfície, arcos entre hubs e pulsos (Pix) correndo pelos arcos.

const VERT = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  varying float vAlpha;
  varying vec3 vColor;
  uniform float uPixelRatio;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixelRatio * (8.0 / -mv.z);
    // escurece o lado de trás do globo
    vec3 n = normalize((modelMatrix * vec4(position, 1.0)).xyz);
    float facing = dot(n, normalize(cameraPosition));
    vAlpha = aAlpha * mix(0.18, 1.0, smoothstep(-0.4, 0.5, facing));
    vColor = aColor;
  }
`;
const FRAG = /* glsl */ `
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    a = pow(a, 1.6);
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`;

type Arc = { curve: THREE.QuadraticBezierCurve3; color: THREE.Color };
type Pulse = { arc: number; t: number; speed: number; alive: boolean };

export function createScene(canvas: HTMLCanvasElement, opts: { accent: string; onPulse?: () => void }) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  const dpr = Math.min(window.devicePixelRatio, 2);
  renderer.setPixelRatio(dpr);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0, 7.2);

  const globe = new THREE.Group();
  globe.rotation.z = 0.32;
  scene.add(globe);

  const R = 2;
  const accent = new THREE.Color(opts.accent);
  const cool = new THREE.Color('#7aa2ff');
  const dim = new THREE.Color('#a9b6cc');

  // --- Nós (esfera de Fibonacci)
  const N = window.innerWidth < 700 ? 1400 : 2600;
  const pos = new Float32Array(N * 3), size = new Float32Array(N), alpha = new Float32Array(N), col = new Float32Array(N * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    pos.set([Math.cos(th) * r * R, y * R, Math.sin(th) * r * R], i * 3);
    size[i] = 1.4 + Math.random() * 1.2;
    alpha[i] = 0.5 + Math.random() * 0.4;
    dim.toArray(col, i * 3);
  }
  const nodeGeo = new THREE.BufferGeometry();
  nodeGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  nodeGeo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  nodeGeo.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1));
  nodeGeo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
  const pointMat = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, uniforms: { uPixelRatio: { value: dpr } },
  });
  globe.add(new THREE.Points(nodeGeo, pointMat));

  // --- Hubs (bancos/instituições)
  const HUBS = 46;
  const hubs: THREE.Vector3[] = [];
  const hubPos = new Float32Array(HUBS * 3), hubSize = new Float32Array(HUBS), hubAlpha = new Float32Array(HUBS), hubCol = new Float32Array(HUBS * 3);
  for (let i = 0; i < HUBS; i++) {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(R * 1.005);
    hubs.push(v);
    v.toArray(hubPos, i * 3);
    hubSize[i] = 5 + Math.random() * 4;
    hubAlpha[i] = 0.9;
    (i % 5 === 0 ? cool : accent).toArray(hubCol, i * 3);
  }
  const hubGeo = new THREE.BufferGeometry();
  hubGeo.setAttribute('position', new THREE.BufferAttribute(hubPos, 3));
  hubGeo.setAttribute('aSize', new THREE.BufferAttribute(hubSize, 1));
  hubGeo.setAttribute('aAlpha', new THREE.BufferAttribute(hubAlpha, 1));
  hubGeo.setAttribute('aColor', new THREE.BufferAttribute(hubCol, 3));
  globe.add(new THREE.Points(hubGeo, pointMat));

  // --- Arcos
  const arcs: Arc[] = [];
  const ARCS = 70;
  const SEG = 48;
  const linePos = new Float32Array(ARCS * SEG * 2 * 3);
  for (let i = 0; i < ARCS; i++) {
    const a = hubs[Math.floor(Math.random() * HUBS)];
    let b = hubs[Math.floor(Math.random() * HUBS)];
    while (b === a) b = hubs[Math.floor(Math.random() * HUBS)];
    const mid = a.clone().add(b).multiplyScalar(0.5);
    const lift = R + a.distanceTo(b) * 0.42;
    mid.normalize().multiplyScalar(lift);
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
    arcs.push({ curve, color: i % 5 === 0 ? cool : accent });
    const pts = curve.getPoints(SEG);
    for (let s = 0; s < SEG; s++) {
      pts[s].toArray(linePos, (i * SEG * 2 + s * 2) * 3);
      pts[s + 1].toArray(linePos, (i * SEG * 2 + s * 2 + 1) * 3);
    }
  }
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
  const lineMat = new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false });
  globe.add(new THREE.LineSegments(lineGeo, lineMat));

  // --- Anéis orbitais
  for (const [r, tilt, op] of [[2.7, 1.2, 0.12], [3.1, -0.5, 0.07]] as const) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.004, 6, 220),
      new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false }),
    );
    ring.rotation.x = Math.PI / 2 + tilt * 0.3;
    ring.rotation.y = tilt;
    scene.add(ring);
  }

  // --- Pulsos com rastro
  const POOL = 160, TRAIL = 8;
  const pulses: Pulse[] = Array.from({ length: POOL }, () => ({ arc: 0, t: 0, speed: 0, alive: false }));
  const pPos = new Float32Array(POOL * TRAIL * 3), pSize = new Float32Array(POOL * TRAIL), pAlpha = new Float32Array(POOL * TRAIL), pCol = new Float32Array(POOL * TRAIL * 3);
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute('aSize', new THREE.BufferAttribute(pSize, 1));
  pGeo.setAttribute('aAlpha', new THREE.BufferAttribute(pAlpha, 1));
  pGeo.setAttribute('aColor', new THREE.BufferAttribute(pCol, 3));
  const pPoints = new THREE.Points(pGeo, pointMat);
  pPoints.frustumCulled = false;
  globe.add(pPoints);
  const tmp = new THREE.Vector3();
  const white = new THREE.Color('#ffffff');

  function spawn() {
    const p = pulses.find((x) => !x.alive);
    if (!p) return;
    p.alive = true;
    p.arc = Math.floor(Math.random() * ARCS);
    p.t = 0;
    p.speed = 0.35 + Math.random() * 0.45;
    opts.onPulse?.();
  }

  // --- Interação
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (e: PointerEvent) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener('pointermove', onMove, { passive: true });
  let scrollK = 0;
  const onScroll = () => { scrollK = Math.min(window.scrollY / window.innerHeight, 1.5); };
  window.addEventListener('scroll', onScroll, { passive: true });

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  let visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(canvas);

  const clock = new THREE.Clock();
  let spawnAcc = 0;
  let raf = 0;

  function frame() {
    raf = requestAnimationFrame(frame);
    if (!visible) { clock.getDelta(); return; }
    const dt = Math.min(clock.getDelta(), 0.05);

    pointer.x += (pointer.tx - pointer.x) * 0.04;
    pointer.y += (pointer.ty - pointer.y) * 0.04;
    globe.rotation.y += dt * 0.07;
    globe.rotation.x = pointer.y * 0.25 + scrollK * 0.35;
    scene.rotation.y = pointer.x * 0.25;
    camera.position.z = 7.2 + scrollK * 1.6;

    spawnAcc += dt * 26;
    while (spawnAcc > 1) { spawn(); spawnAcc--; }

    for (let i = 0; i < POOL; i++) {
      const p = pulses[i];
      if (p.alive) { p.t += dt * p.speed; if (p.t > 1) p.alive = false; }
      const arc = arcs[p.arc];
      for (let k = 0; k < TRAIL; k++) {
        const idx = i * TRAIL + k;
        const t = p.t - k * 0.018;
        if (!p.alive || t < 0) { pAlpha[idx] = 0; continue; }
        arc.curve.getPoint(t, tmp);
        tmp.toArray(pPos, idx * 3);
        const head = k === 0;
        pSize[idx] = head ? 9 : 7 * (1 - k / TRAIL);
        pAlpha[idx] = (head ? 1 : 0.7 * (1 - k / TRAIL)) * Math.sin(Math.PI * Math.min(p.t, 1));
        (head ? white : arc.color).toArray(pCol, idx * 3);
      }
    }
    pGeo.attributes.position.needsUpdate = true;
    pGeo.attributes.aSize.needsUpdate = true;
    pGeo.attributes.aAlpha.needsUpdate = true;
    pGeo.attributes.aColor.needsUpdate = true;

    renderer.render(scene, camera);
  }

  if (reduced) {
    for (let i = 0; i < 40; i++) { spawn(); pulses[i].t = Math.random(); }
    clock.getDelta();
    frame();
    cancelAnimationFrame(raf);
  } else {
    frame();
  }

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect(); io.disconnect();
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('scroll', onScroll);
    renderer.dispose();
  };
}
