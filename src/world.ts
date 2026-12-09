import * as THREE from 'three';

// Um mundo 3D só, percorrido pela câmera conforme a rolagem.
// Lugares (índice das chaves): sertão 0 → janela 1 → setup 2 → globo 3 → ponte 4
//          → cidade 5 → servidor 6 → planta em wireframe 7 → céu 8

type Key = { pos: THREE.Vector3; target: THREE.Vector3; bg: THREE.Color; fogNear: number; fogFar: number; sky: number; wire: number };
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);

const G = V(0, 58, -40); // globo
const BR = V(0, 60, -118); // ponte
const TOWN = V(0, 0, -205); // cidade
const RACK = V(0, 0, -262); // servidor
const OFFICE = V(140, 0, 60); // o setup

const KEYS: Key[] = [
  { pos: V(0, 6, 36), target: V(0, 2.5, 0), bg: C('#1b0f1a'), fogNear: 30, fogFar: 140, sky: 1, wire: 0 },
  { pos: V(1.6, 1.9, 4.2), target: V(0.8, 1.6, 1.6), bg: C('#120a14'), fogNear: 10, fogFar: 90, sky: 0.8, wire: 0 },
  { pos: V(138.4, 2.6, 66.5), target: V(137.6, 1.7, 60), bg: C('#06070c'), fogNear: 14, fogFar: 60, sky: 0, wire: 0 },
  { pos: V(-6, 62, -6), target: V(-13, 57, -40), bg: C('#05070b'), fogNear: 40, fogFar: 160, sky: 0, wire: 0 },
  { pos: V(-8, 74, -66), target: V(-14, 56, -118), bg: C('#04060c'), fogNear: 40, fogFar: 170, sky: 0, wire: 0 },
  { pos: V(18, 26, -168), target: TOWN, bg: C('#0b0a12'), fogNear: 30, fogFar: 150, sky: 0.4, wire: 0 },
  { pos: V(0, 5, -244), target: V(0, 4.5, -262), bg: C('#030405'), fogNear: 6, fogFar: 60, sky: 0, wire: 0 },
  { pos: V(-40, 160, -110), target: V(0, 20, -140), bg: C('#04080a'), fogNear: 200, fogFar: 520, sky: 0, wire: 1 },
  { pos: V(0, 95, 70), target: G, bg: C('#05070b'), fogNear: 80, fogFar: 380, sky: 0.2, wire: 0 },
];

const POINT_VERT = /* glsl */ `
  attribute float aSize; attribute float aAlpha; attribute vec3 aColor;
  varying float vAlpha; varying vec3 vColor; uniform float uPR;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPR * (14.0 / -mv.z);
    vAlpha = aAlpha; vColor = aColor;
  }`;
const POINT_FRAG = /* glsl */ `
  varying float vAlpha; varying vec3 vColor;
  void main() { float d = length(gl_PointCoord - 0.5); float a = pow(smoothstep(0.5, 0.0, d), 1.6); gl_FragColor = vec4(vColor, a * vAlpha); }`;

function points(n: number, mat: THREE.ShaderMaterial) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  g.setAttribute('aSize', new THREE.BufferAttribute(new Float32Array(n), 1));
  g.setAttribute('aAlpha', new THREE.BufferAttribute(new Float32Array(n), 1));
  g.setAttribute('aColor', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  const p = new THREE.Points(g, mat);
  p.frustumCulled = false;
  return p;
}

function label(text: string, color = '#eef0f4', size = 64) {
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d')!;
  ctx.font = `${size}px Anton, Impact, sans-serif`;
  c.width = Math.ceil(ctx.measureText(text).width) + 20; c.height = size + 24;
  ctx.font = `${size}px Anton, Impact, sans-serif`;
  ctx.fillStyle = color; ctx.textBaseline = 'middle'; ctx.fillText(text, 10, c.height / 2);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  s.scale.set(c.width / c.height * 2, 2, 1);
  return s;
}

export type World = {
  setU: (u: number) => void; // posição contínua na história, 0..7
  setLocal: (ch: number, p: number) => void; // progresso dentro de um capítulo (0..1)
  pulseCount: () => number;
  setMode: (m: 'focus' | 'relax') => void;
  setPaused: (p: boolean) => void; // seção opaca cobrindo a tela: não precisa renderizar
  dispose: () => void;
};
export type OfficeEvents = { onHover?: (id: string | null, x: number, y: number) => void; onClick?: (id: string) => void; health?: () => string[] };

export function createWorld(canvas: HTMLCanvasElement, opts: { mobile: boolean; lang?: 'pt' | 'en'; events?: OfficeEvents }): World {
  const en = opts.lang === 'en';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !opts.mobile, powerPreference: 'high-performance' });
  // no celular a tela tem DPR ~3: renderizar em 1x é o que mais pesa na fluidez
  const dpr = opts.mobile ? 1 : Math.min(window.devicePixelRatio, 2);
  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  scene.background = KEYS[0].bg.clone();
  scene.fog = new THREE.Fog(KEYS[0].bg.clone(), 30, 140);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1200);

  const accent = C('#3ee6c4');
  const cool = C('#7aa2ff');
  const warm = C('#ffb547');
  const pmat = new THREE.ShaderMaterial({ vertexShader: POINT_VERT, fragmentShader: POINT_FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uPR: { value: dpr } } });
  const wireables: THREE.MeshStandardMaterial[] = [];
  const std = (color: string, extra: THREE.MeshStandardMaterialParameters = {}) => {
    // no celular, Lambert no lugar do PBR: bem mais barato por pixel e o visual low-poly quase não muda
    if (opts.mobile) {
      const { roughness: _r, metalness: _m, ...rest } = extra;
      const m = new THREE.MeshLambertMaterial({ color, flatShading: true, ...(rest as THREE.MeshLambertMaterialParameters) }) as unknown as THREE.MeshStandardMaterial;
      wireables.push(m);
      return m;
    }
    const m = new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.9, ...extra });
    wireables.push(m);
    return m;
  };

  // ---------- luz
  const hemi = new THREE.HemisphereLight('#ff9a6a', '#1a1020', 0.9);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight('#ffb07a', 1.6);
  sun.position.set(-40, 18, -60);
  scene.add(sun);

  // ---------- céu: gradiente + estrelas
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, transparent: true, fog: false,
    uniforms: { uO: { value: 1 } },
    vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `varying vec3 vP; uniform float uO;
      void main(){ float h = clamp(vP.y*1.6+0.1,0.0,1.0);
        vec3 c = mix(vec3(1.0,0.48,0.22), vec3(0.32,0.12,0.30), smoothstep(0.0,0.25,h));
        c = mix(c, vec3(0.03,0.04,0.09), smoothstep(0.2,0.75,h));
        gl_FragColor = vec4(c, uO); }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat);
  scene.add(sky);
  const STARS = opts.mobile ? 500 : 1800;
  const stars = points(STARS, pmat);
  {
    const a = stars.geometry.attributes;
    for (let i = 0; i < STARS; i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(500);
      v.y = Math.abs(v.y) * 0.9 + 20;
      (a.position.array as Float32Array).set([v.x, v.y, v.z], i * 3);
      (a.aSize.array as Float32Array)[i] = 30 + Math.random() * 60;
      (a.aAlpha.array as Float32Array)[i] = 0.3 + Math.random() * 0.7;
      (a.aColor.array as Float32Array).set([1, 1, 1], i * 3);
    }
  }
  scene.add(stars);

  // ---------- sertão
  const ground = new THREE.PlaneGeometry(260, 360, 90, 120);
  ground.rotateX(-Math.PI / 2);
  ground.translate(0, 0, -110);
  {
    const p = ground.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      const flat = Math.min(1, Math.hypot(x, z) / 18) * Math.min(1, Math.hypot(x - TOWN.x, z - TOWN.z) / 45) * Math.min(1, Math.hypot(x - RACK.x, z - RACK.z) / 25);
      const h = (Math.sin(x * 0.07) * Math.cos(z * 0.05) * 3 + Math.sin(x * 0.21 + z * 0.13) * 0.8 + (Math.abs(x) > 70 ? (Math.abs(x) - 70) * 0.25 : 0)) * flat;
      p.setY(i, h);
    }
    ground.computeVertexNormals();
  }
  scene.add(new THREE.Mesh(ground, std('#3b2618')));

  // mandacarus
  const cactusMat = std('#2f4a2a');
  const rnd = (a: number, b: number) => a + Math.random() * (b - a);
  for (let i = 0; i < 70; i++) {
    const x = rnd(-90, 90), z = rnd(-150, 40);
    if (Math.hypot(x, z) < 9 || Math.hypot(x - TOWN.x, z - TOWN.z) < 40) continue;
    const g = new THREE.Group();
    const h = rnd(1.5, 4);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, h, 6), cactusMat);
    trunk.position.y = h / 2; g.add(trunk);
    for (let k = 0; k < 2; k++) {
      const ah = rnd(0.6, 1.4);
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, ah, 6), cactusMat);
      const side = k ? 1 : -1;
      arm.position.set(side * 0.45, h * rnd(0.45, 0.7) + ah / 2, 0); g.add(arm);
      const elbow = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.45, 6), cactusMat);
      elbow.rotation.z = Math.PI / 2; elbow.position.set(side * 0.24, arm.position.y - ah / 2, 0); g.add(elbow);
    }
    g.position.set(x, 0, z); g.rotation.y = rnd(0, 6);
    scene.add(g);
  }

  // a casa (origem)
  const house = new THREE.Group();
  const wall = new THREE.Mesh(new THREE.BoxGeometry(4, 2.6, 3.2), std('#c9a27a'));
  wall.position.y = 1.3; house.add(wall);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(3.3, 1.6, 4), std('#8a3b22'));
  roof.position.y = 3.4; roof.rotation.y = Math.PI / 4; house.add(roof);
  const winMat = new THREE.MeshBasicMaterial({ color: '#ffcf7a' });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.8), winMat);
  win.position.set(0.8, 1.6, 1.61); house.add(win);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.45), new THREE.MeshBasicMaterial({ color: accent }));
  screen.position.set(0.8, 1.55, 1.2); house.add(screen);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.6), std('#4a2a18'));
  door.position.set(-0.9, 0.8, 1.61); house.add(door);
  const lamp = new THREE.PointLight('#ffb35a', 6, 14, 2);
  lamp.position.set(0.8, 1.6, 2.4); house.add(lamp);
  scene.add(house);

  // linhas de luz: da janela até o globo
  const beams: THREE.Mesh[] = [];
  const beamMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uT: { value: 0 }, uC: { value: accent }, uO: { value: 0 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `varying vec2 vUv; uniform float uT; uniform vec3 uC; uniform float uO;
      void main(){ float d = fract(vUv.x*6.0 - uT); float a = smoothstep(0.0,0.15,d)*smoothstep(0.6,0.2,d); a *= smoothstep(uO, uO - 0.08, vUv.x); gl_FragColor = vec4(uC, a*0.9); }`,
  });
  for (let i = 0; i < 6; i++) {
    const a = V(0.8, 1.6, 1.7);
    const b = G.clone().add(new THREE.Vector3().randomDirection().multiplyScalar(10));
    const curve = new THREE.CubicBezierCurve3(a, V(rnd(-12, 12), 14, rnd(4, 14)), V(rnd(-20, 20), 45, rnd(-10, -25)), b);
    const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 120, 0.05, 5), beamMat);
    beams.push(m); scene.add(m);
  }

  // ---------- globo do Pix
  const globe = new THREE.Group();
  globe.position.copy(G);
  scene.add(globe);
  const R = 10;
  const NODES = opts.mobile ? 700 : 2200;
  const nodes = points(NODES, pmat);
  {
    const a = nodes.geometry.attributes; const gold = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < NODES; i++) {
      const y = 1 - (i / (NODES - 1)) * 2, r = Math.sqrt(1 - y * y), th = gold * i;
      (a.position.array as Float32Array).set([Math.cos(th) * r * R, y * R, Math.sin(th) * r * R], i * 3);
      (a.aSize.array as Float32Array)[i] = 4 + Math.random() * 3;
      (a.aAlpha.array as Float32Array)[i] = 0.35 + Math.random() * 0.35;
      (a.aColor.array as Float32Array).set([0.66, 0.72, 0.82], i * 3);
    }
  }
  globe.add(nodes);
  const hubs = Array.from({ length: 40 }, () => new THREE.Vector3().randomDirection().multiplyScalar(R * 1.01));
  const arcs = Array.from({ length: 60 }, (_, i) => {
    const a = hubs[i % hubs.length], b = hubs[(i * 7 + 3) % hubs.length];
    const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(R + a.distanceTo(b) * 0.45);
    return new THREE.QuadraticBezierCurve3(a, mid, b);
  });
  {
    const pos: number[] = [];
    arcs.forEach((c) => { const pts = c.getPoints(40); for (let s = 0; s < 40; s++) pos.push(...pts[s].toArray(), ...pts[s + 1].toArray()); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    globe.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false })));
  }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(15, 0.03, 6, 200), new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.25 }));
  ring.rotation.x = Math.PI / 2.3; globe.add(ring);
  const POOL = opts.mobile ? 60 : 140, TR = opts.mobile ? 5 : 7;
  const pulses = Array.from({ length: POOL }, () => ({ arc: 0, t: 0, sp: 0, on: false }));
  const pp = points(POOL * TR, pmat); globe.add(pp);
  let pulseTotal = 0;

  // ---------- ponte PAN → BTG
  const bridge = new THREE.Group(); bridge.position.copy(BR); scene.add(bridge);
  const platform = (x: number, color: string, name: string) => {
    const g = new THREE.Group(); g.position.x = x;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(9, 10, 1.2, 8), std('#141822', { emissive: color, emissiveIntensity: 0.15 }));
    g.add(base);
    for (let i = 0; i < 14; i++) {
      const h = rnd(2, 12);
      const b = new THREE.Mesh(new THREE.BoxGeometry(rnd(1.2, 2.4), h, rnd(1.2, 2.4)), std('#1b2130', { emissive: color, emissiveIntensity: rnd(0.05, 0.35) }));
      const a = rnd(0, Math.PI * 2), r = rnd(1, 7);
      b.position.set(Math.cos(a) * r, h / 2 + 0.6, Math.sin(a) * r); g.add(b);
    }
    const l = label(name, color, 72); l.position.set(0, 17, 0); l.scale.multiplyScalar(2.4); g.add(l);
    bridge.add(g);
  };
  platform(-28, '#7aa2ff', 'PAN');
  platform(28, '#3ee6c4', 'BTG');
  const bCurve = new THREE.QuadraticBezierCurve3(V(-22, 3, 0), V(0, 18, 0), V(22, 3, 0));
  bridge.add(new THREE.Mesh(new THREE.TubeGeometry(bCurve, 80, 0.12, 6), new THREE.MeshBasicMaterial({ color: '#2a3550' })));
  const FLOW = opts.mobile ? 700 : 3500;
  const flow = points(FLOW, pmat); bridge.add(flow);
  const flowSeed = Float32Array.from({ length: FLOW * 3 }, () => Math.random());
  // repositórios do incidente
  const repos: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(6, 3, 6), std('#1a1d26', { emissive: '#ff5c8a', emissiveIntensity: 0 }));
    m.position.set((i - 1) * 9, -12, 6); bridge.add(m); repos.push(m);
  }
  const scan = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 8), new THREE.MeshBasicMaterial({ color: '#ff5c8a', transparent: true, opacity: 0, blending: THREE.AdditiveBlending }));
  scan.position.set(-14, -12, 9.2); bridge.add(scan);

  // ---------- cidade (projetos)
  const town = new THREE.Group(); town.position.copy(TOWN); scene.add(town);
  const clientNames = en ? ['MOTO CRM', 'AI OPS', 'QA AGENT', 'HÉLIO', 'FORJA', 'INTAKE', 'PILA', 'VILAO'] : ['CRM MOTOS', 'AI OPS', 'AGENTE QA', 'HÉLIO', 'FORJA', 'ANAMNESE', 'PILA', 'VILAO'];
  const clients: { mat: THREE.MeshStandardMaterial; light: THREE.PointLight; tag: THREE.Sprite }[] = [];
  const winTex = (() => {
    const c = document.createElement('canvas'); c.width = 32; c.height = 64; const x = c.getContext('2d')!;
    x.fillStyle = '#000'; x.fillRect(0, 0, 32, 64); x.fillStyle = '#fff';
    for (let r = 0; r < 8; r++) for (let k = 0; k < 4; k++) if (Math.random() > 0.35) x.fillRect(3 + k * 7, 3 + r * 7.6, 4, 4);
    const tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.magFilter = THREE.NearestFilter; return tex;
  })();
  let ci = 0;
  for (let gx = -4; gx <= 4; gx++) for (let gz = -4; gz <= 4; gz++) {
    if (Math.random() < 0.25) continue;
    const isClient = ci < clientNames.length && Math.abs(gx) <= 3 && Math.abs(gz) <= 3 && Math.random() < 0.22;
    const h = isClient ? rnd(4, 9) : rnd(1.5, 7);
    const w = rnd(2.4, 3.6);
    const mat = std(isClient ? '#2a2632' : '#1d1b24', { emissive: '#ffd08a', emissiveMap: winTex, emissiveIntensity: isClient ? 0.05 : rnd(0.1, 0.5) });
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), mat);
    b.position.set(gx * 6 + rnd(-0.6, 0.6), h / 2, gz * 6 + rnd(-0.6, 0.6));
    town.add(b);
    if (isClient) {
      const light = new THREE.PointLight('#3ee6c4', 0, 18, 2); light.position.set(b.position.x, h + 2, b.position.z); if (!opts.mobile) town.add(light);
      const tag = label(clientNames[ci], '#3ee6c4', 56); tag.position.set(b.position.x, h + 3.2, b.position.z); tag.material.opacity = 0; town.add(tag);
      clients.push({ mat, light, tag }); ci++;
    }
  }
  const drones = Array.from({ length: 6 }, (_, i) => {
    const d = new THREE.Mesh(new THREE.OctahedronGeometry(0.5), new THREE.MeshBasicMaterial({ color: i % 2 ? '#c08bff' : '#3ee6c4' }));
    town.add(d); return { d, r: rnd(10, 22), s: rnd(0.3, 0.7) * (i % 2 ? 1 : -1), y: rnd(12, 18), o: rnd(0, 6) };
  });

  // ---------- servidor (sala de máquinas)
  const rack = new THREE.Group(); rack.position.copy(RACK); scene.add(rack);
  const LEDS = 360;
  const ledGeo = new THREE.BoxGeometry(0.18, 0.08, 0.05);
  const ledMesh = new THREE.InstancedMesh(ledGeo, new THREE.MeshBasicMaterial({ color: '#ffffff' }), LEDS);
  for (let side = -1; side <= 1; side += 2) {
    const body = new THREE.Mesh(new THREE.BoxGeometry(5, 12, 4), std('#0d1016', { metalness: 0.6, roughness: 0.5 }));
    body.position.set(side * 4, 6, 0); rack.add(body);
  }
  const dummy = new THREE.Object3D(); const ledColors = [accent, cool, warm, C('#ff5c8a')];
  for (let i = 0; i < LEDS; i++) {
    const side = i % 2 ? 1 : -1;
    dummy.position.set(side * 4 + rnd(-2, 2) - side * 0, rnd(0.5, 11.5), 2.03 * 1);
    dummy.position.x = side * 4 + (Math.floor(rnd(0, 8)) - 3.5) * 0.5;
    dummy.updateMatrix(); ledMesh.setMatrixAt(i, dummy.matrix);
    ledMesh.setColorAt(i, ledColors[Math.floor(Math.random() * (Math.random() < 0.8 ? 1 : 4))]);
  }
  ledMesh.instanceMatrix.needsUpdate = true; rack.add(ledMesh);
  const rackLight = new THREE.PointLight('#3ee6c4', 8, 30, 2); rackLight.position.set(0, 6, 6); rack.add(rackLight);


  // ---------- o setup (capítulo 1): escritório com Ambilight e easter eggs
  const office = (() => {
    const g = new THREE.Group(); g.position.copy(OFFICE); scene.add(g);
    const dark = std('#121318'), graphite = std('#1c1e25'), navy = std('#0d1424');
    const floor = new THREE.Mesh(new THREE.BoxGeometry(14, 0.2, 10), dark); floor.position.set(0, -0.1, 0); g.add(floor);
    const back = new THREE.Mesh(new THREE.BoxGeometry(14, 7, 0.2), navy); back.position.set(0, 3.5, -2.2); g.add(back);
    const left = new THREE.Mesh(new THREE.BoxGeometry(0.2, 7, 10), graphite); left.position.set(-7, 3.5, 2.8); g.add(left);
    const desk = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.12, 1.8), std('#202228', { roughness: 0.6 })); desk.position.set(0, 1, -0.8); g.add(desk);
    for (const x of [-2.5, 2.5]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1, 1.6), graphite); leg.position.set(x, 0.5, -0.8); g.add(leg); }
    const hover: THREE.Object3D[] = [];
    const tag = (o: THREE.Object3D, id: string) => { o.userData.id = id; o.traverse((c) => (c.userData.id = id)); hover.push(o); };

    // monitores com tela viva
    const screens: { ctx: CanvasRenderingContext2D; tex: THREE.CanvasTexture; kind: string }[] = [];
    const monitor = (x: number, rotY: number, kind: string) => {
      const c = document.createElement('canvas'); c.width = 512; c.height = 300;
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.Group();
      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.05, 0.06), std('#0a0a0c')); m.add(frame);
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.66, 0.96), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.z = 0.035; m.add(scr);
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.5, 0.08), graphite); stand.position.y = -0.7; m.add(stand);
      m.position.set(x, 1.75, -1.25); m.rotation.y = rotY; g.add(m);
      screens.push({ ctx: c.getContext('2d')!, tex, kind });
      if (kind === 'health') tag(m, 'monitor');
      return m;
    };
    monitor(-1.75, 0.35, 'code'); monitor(0, 0, 'health'); monitor(1.75, -0.35, 'logs');
    // Ambilight
    const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d')!; const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
    const glows = [[-1.9, '#7b5cff'], [0, '#3ee6c4'], [1.9, '#7b5cff']].map(([x, c]) => {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: c as string, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
      sp.position.set(x as number, 1.8, -2.05); sp.scale.set(3.4, 2.4, 1); g.add(sp); return sp;
    });
    const l1 = new THREE.PointLight('#3ee6c4', 10, 10, 2); l1.position.set(0, 2.2, -1.6); g.add(l1);
    const l2 = new THREE.PointLight('#7b5cff', 8, 10, 2); l2.position.set(-3, 2.5, -1.5); g.add(l2);
    const l3 = new THREE.PointLight('#ffb547', 0, 12, 2); l3.position.set(2, 4, 2); g.add(l3);
    const fill = new THREE.PointLight('#9fb4ff', 7, 16, 2); fill.position.set(-1, 4.5, 5); g.add(fill);
    g.add(new THREE.AmbientLight('#1a2238', 1.2));
    // gabinete com fita RGB
    const pc = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.3, 1.3), std('#0c0d10')); pc.position.set(3.4, 0.65, -0.8); g.add(pc);
    const rgb = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1.1, 0.04), new THREE.MeshBasicMaterial({ color: '#3ee6c4' })); rgb.position.set(3.09, 0.65, -0.2); g.add(rgb);
    // teclado
    const kb = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.04, 0.38), std('#15161b')); kb.position.set(0, 1.08, -0.3); g.add(kb);
    // estante com PS2 + HD externo
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.08, 0.6), graphite); shelf.position.set(1.2, 3.25, -1.85); g.add(shelf);
    const ps2 = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.24, 0.6), std('#0b0b0e', { roughness: 0.4 })); ps2.add(body);
    const ps2line = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.012, 0.01), new THREE.MeshBasicMaterial({ color: '#3b6dff' })); ps2line.position.set(0, 0.02, 0.305); ps2.add(ps2line);
    const hd = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.06, 0.42), std('#2a2c33')); hd.position.set(0.7, -0.09, 0); ps2.add(hd);
    ps2.position.set(0.9, 3.41, -1.8); g.add(ps2); tag(ps2, 'ps2');
    // livro aberto + Vegvísir
    const book = new THREE.Group();
    for (const sgn of [-1, 1]) { const pg = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.03, 0.46), std('#e8e0cc')); pg.position.x = sgn * 0.17; pg.rotation.z = sgn * -0.08; book.add(pg); }
    book.position.set(1.75, 1.1, -0.3); book.rotation.y = -0.3; g.add(book);
    const veg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.03, 24), std('#a7adb7', { metalness: 0.9, roughness: 0.3 })); veg.position.set(2.3, 1.08, -0.15); g.add(veg);
    tag(book, 'book'); tag(veg, 'book');
    // bola de futevôlei
    const ballTex = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d')!; const cols = ['#ffd23f', '#1f5fd6', '#ffffff', '#1f5fd6', '#ffd23f', '#ffffff']; cols.forEach((cl, i) => { x.fillStyle = cl; x.fillRect(i * 43, 0, 43, 128); }); return new THREE.CanvasTexture(c); })();
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 16), new THREE.MeshStandardMaterial({ map: ballTex, roughness: 0.6 }));
    ball.position.set(2.5, 0.3, 1.9); g.add(ball); tag(ball, 'ball');
    // interruptor inteligente
    const sw = new THREE.Group();
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.5, 0.04), std('#e9eaee', { roughness: 0.3 })); sw.add(plate);
    const swLed = new THREE.Mesh(new THREE.CircleGeometry(0.03, 12), new THREE.MeshBasicMaterial({ color: '#3ee6c4' })); swLed.position.set(0, 0.16, 0.025); sw.add(swLed);
    sw.position.set(3.1, 2.7, -2.08); g.add(sw); tag(sw, 'switch');
    // cadeira
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.12, 0.9), std('#16171c')); seat.position.set(0.2, 0.75, 0.6); g.add(seat);
    const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.2, 0.12), std('#16171c')); backrest.position.set(0.2, 1.4, 1.05); g.add(backrest);

    let mode: 'focus' | 'relax' = 'focus';
    let last = 0, lines: string[] = [], bounce = 0;
    const code = ['public async Task<PixResult> SendAsync(PixRequest req)', '{', '  if (await _idem.ExistsAsync(req.Key))', '    return PixResult.Duplicate(req.Key);', '  var tx = Transaction.Create(req);', '  await _db.SaveAsync(tx);', '  await _bus.PublishAsync(new PixCreated(tx.Id));', '  return PixResult.Accepted(tx.Id);', '}'];
    function draw(time: number) {
      for (const s of screens) {
        const x = s.ctx; x.fillStyle = mode === 'focus' ? '#05070b' : '#140b06'; x.fillRect(0, 0, 512, 300);
        x.font = '17px "JetBrains Mono Variable", monospace';
        if (mode === 'relax') {
          x.fillStyle = '#ffb547'; x.font = '26px Anton, sans-serif'; x.fillText(s.kind === 'health' ? (en ? 'OFFLINE · RECHARGING' : 'OFFLINE · RECARREGANDO') : '♪ trap / indie', 24, 60);
          x.font = '17px "JetBrains Mono Variable", monospace'; x.fillStyle = '#c9a27a';
          x.fillText(s.kind === 'health' ? (en ? 'back tomorrow, consistent.' : 'volta amanhã, consistente.') : (en ? 'playlist: focus off' : 'playlist: foco desligado'), 24, 100);
        } else if (s.kind === 'code') {
          const off = Math.floor(time * 1.5) % code.length;
          code.forEach((l, i) => { x.fillStyle = i === off ? '#3ee6c4' : '#8b93a3'; x.fillText(l, 16, 34 + i * 28); });
        } else if (s.kind === 'health') {
          x.fillStyle = '#eef0f4'; x.font = '22px Anton, sans-serif'; x.fillText('OBSERVABILITY · STATUS: OK', 16, 36);
          x.font = '16px "JetBrains Mono Variable", monospace';
          (opts.events?.health?.() ?? []).slice(0, 7).forEach((l, i) => { x.fillStyle = '#3ee6c4'; x.fillText(l, 16, 76 + i * 30); });
        } else {
          if (Math.random() < 0.7) lines.push(`${new Date().toISOString().slice(11, 19)} INFO pix.liquidacao ack #${(Math.random() * 99999) | 0}`);
          lines = lines.slice(-9);
          lines.forEach((l, i) => { x.fillStyle = i === lines.length - 1 ? '#eef0f4' : '#6f7787'; x.fillText(l, 12, 30 + i * 30); });
        }
        s.tex.needsUpdate = true;
      }
    }
    // interação: raycast só quando a câmera está no setup
    const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2();
    let active = false, hovered: string | null = null;
    const pick = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const hit = ray.intersectObjects(hover, true)[0];
      return (hit?.object.userData.id as string) ?? null;
    };
    addEventListener('pointermove', (e) => {
      if (!active) { if (hovered) { hovered = null; opts.events?.onHover?.(null, 0, 0); } return; }
      const id = pick(e);
      if (id !== hovered) { hovered = id; document.documentElement.classList.toggle('pick', !!id); }
      opts.events?.onHover?.(id, e.clientX, e.clientY);
    }, { passive: true });
    addEventListener('click', (e) => {
      if (!active) return;
      if ((e.target as HTMLElement).closest('a, button, input, select, textarea')) return;
      const id = pick(e as PointerEvent);
      if (!id) return;
      if (id === 'ball') bounce = 1;
      opts.events?.onClick?.(id);
    });
    return {
      tick(time: number, uS: number) {
        active = uS > 1.6 && uS < 2.4;
        if (uS > 1.2 && uS < 3.2 && time - last > 0.35) { last = time; draw(time); }
        rgb.material.color.setHSL((time * 0.1) % 1, 0.8, 0.55);
        if (bounce > 0) { bounce = Math.max(0, bounce - 0.02); ball.position.y = 0.3 + Math.abs(Math.sin(bounce * Math.PI * 3)) * 1.4 * bounce; ball.rotation.x += 0.2; }
      },
      setMode(m: 'focus' | 'relax') {
        mode = m;
        const f = m === 'focus';
        l1.intensity = f ? 10 : 0; l2.intensity = f ? 8 : 0; l3.intensity = f ? 0 : 14;
        glows.forEach((gl, i) => gl.material.color.set(f ? (i === 1 ? '#3ee6c4' : '#7b5cff') : '#ff9a3c'));
        swLed.material.color.set(f ? '#3ee6c4' : '#ffb547');
        last = 0;
      },
    };
  })();

  // ---------- estado de rolagem
  const posCurve = new THREE.CatmullRomCurve3(KEYS.map((k) => k.pos), false, 'centripetal');
  const tgtCurve = new THREE.CatmullRomCurve3(KEYS.map((k) => k.target), false, 'centripetal');
  let u = 0, uS = 0;
  const local = new Array(KEYS.length).fill(0);
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (e: PointerEvent) => { pointer.tx = e.clientX / innerWidth - 0.5; pointer.ty = e.clientY / innerHeight - 0.5; };
  addEventListener('pointermove', onMove, { passive: true });

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.fov = w < 700 ? 62 : 50; camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize();

  const tmp = new THREE.Vector3(), tgt = new THREE.Vector3(), col = new THREE.Color();
  const white = C('#ffffff');
  const clock = new THREE.Clock();
  let raf = 0, time = 0, spawnAcc = 0, lastWire = -1;
  let pulsesDirty = true, flowDirty = true, paused = false, acc = 0, slow = 0, frames = 0, scale = 1;
  // celular: 30 quadros por segundo bastam para o fundo e liberam a CPU/GPU para a rolagem
  const minDt = opts.mobile && !reduced ? 1 / 30 : 0;

  function lerpKey(f: number) {
    const i = Math.min(KEYS.length - 2, Math.floor(f)), k = f - i, a = KEYS[i], b = KEYS[i + 1];
    const e = k * k * (3 - 2 * k);
    (scene.background as THREE.Color).copy(a.bg).lerp(b.bg, e);
    const fog = scene.fog as THREE.Fog;
    fog.color.copy(scene.background as THREE.Color);
    fog.near = THREE.MathUtils.lerp(a.fogNear, b.fogNear, e); fog.far = THREE.MathUtils.lerp(a.fogFar, b.fogFar, e);
    skyMat.uniforms.uO.value = THREE.MathUtils.lerp(a.sky, b.sky, e);
    return THREE.MathUtils.lerp(a.wire, b.wire, e);
  }

  function frame() {
    raf = requestAnimationFrame(frame);
    const raw = clock.getDelta();
    if (paused) return;
    acc += raw;
    if (acc < minDt) return;
    const interval = acc; const dt = Math.min(acc, 0.05); acc = 0;
    // celular lento: se a média passar de ~40 ms por quadro, baixa a resolução do 3D (até 60%)
    if (opts.mobile) {
      slow = slow * 0.9 + interval * 1000 * 0.1; frames++;
      if (frames > 45 && slow > 40 && scale > 0.6) { scale = Math.max(0.6, scale - 0.15); renderer.setPixelRatio(dpr * scale); pmat.uniforms.uPR.value = dpr * scale; resize(); frames = 0; }
    }
    time += dt;
    uS += (u - uS) * Math.min(1, dt * 4);
    pointer.x += (pointer.tx - pointer.x) * 0.05; pointer.y += (pointer.ty - pointer.y) * 0.05;

    const f = THREE.MathUtils.clamp(uS / (KEYS.length - 1), 0, 1);
    posCurve.getPoint(f, tmp); tgtCurve.getPoint(f, tgt);
    camera.position.copy(tmp).add(new THREE.Vector3(pointer.x * 2.5, -pointer.y * 1.5, 0));
    camera.lookAt(tgt);
    const wire = lerpKey(uS);
    const w = wire > 0.5;
    if (w !== (lastWire === 1)) { wireables.forEach((m) => (m.wireframe = w)); lastWire = w ? 1 : 0; }
    hemi.intensity = THREE.MathUtils.lerp(0.9, 0.35, Math.min(1, uS / 1.5));
    office.tick(time, uS);

    // origem: janela pulsando, feixes subindo
    winMat.color.setHSL(0.1, 1, 0.65 + Math.sin(time * 3) * 0.05);
    beamMat.uniforms.uT.value = time * 0.5;
    beamMat.uniforms.uO.value = THREE.MathUtils.clamp((uS - 2.3) * 1.1, 0, 1.08);

    // globo
    globe.rotation.y += dt * 0.08;
    const gOn = uS > 2.2 && uS < 4.6;
    if (gOn) { spawnAcc += dt * 30; while (spawnAcc > 1) { const p = pulses.find((x) => !x.on); if (p) { p.on = true; p.arc = (Math.random() * arcs.length) | 0; p.t = 0; p.sp = 0.4 + Math.random() * 0.5; pulseTotal++; } spawnAcc--; } }
    const anyPulse = gOn || pulses.some((x) => x.on);
    if (anyPulse || pulsesDirty) {
      pulsesDirty = anyPulse;
      const a = pp.geometry.attributes;
      for (let i = 0; i < POOL; i++) {
        const p = pulses[i];
        if (p.on) { p.t += dt * p.sp; if (p.t > 1) p.on = false; }
        for (let k = 0; k < TR; k++) {
          const idx = i * TR + k, t = p.t - k * 0.02;
          if (!p.on || t < 0) { (a.aAlpha.array as Float32Array)[idx] = 0; continue; }
          arcs[p.arc].getPoint(t, tmp);
          (a.position.array as Float32Array).set([tmp.x, tmp.y, tmp.z], idx * 3);
          (a.aSize.array as Float32Array)[idx] = k === 0 ? 14 : 10 * (1 - k / TR);
          (a.aAlpha.array as Float32Array)[idx] = (k === 0 ? 1 : 0.7 * (1 - k / TR)) * Math.sin(Math.PI * p.t);
          (k === 0 ? white : accent).toArray(a.aColor.array as Float32Array, idx * 3);
        }
      }
      a.position.needsUpdate = a.aSize.needsUpdate = a.aAlpha.needsUpdate = a.aColor.needsUpdate = true;
    }

    // ponte: fluxo de clientes, quantidade proporcional ao progresso do capítulo 3
    {
      const lp = local[4];
      const a = flow.geometry.attributes;
      const active = Math.floor(FLOW * Math.min(1, lp * 1.3));
      const flowOn = uS >= 3.2 && uS <= 5.4 && active > 0;
      if (flowOn || flowDirty) {
      flowDirty = flowOn;
      for (let i = 0; i < FLOW; i++) {
        if (i >= active || uS < 3.2 || uS > 5.4) { (a.aAlpha.array as Float32Array)[i] = 0; continue; }
        const t = (flowSeed[i * 3] + time * (0.08 + flowSeed[i * 3 + 1] * 0.08)) % 1;
        bCurve.getPoint(t, tmp);
        tmp.y += (flowSeed[i * 3 + 2] - 0.5) * 2.2 * Math.sin(Math.PI * t);
        tmp.z += (flowSeed[i * 3 + 1] - 0.5) * 3 * Math.sin(Math.PI * t);
        (a.position.array as Float32Array).set([tmp.x, tmp.y, tmp.z], i * 3);
        (a.aSize.array as Float32Array)[i] = 5;
        (a.aAlpha.array as Float32Array)[i] = 0.85 * Math.sin(Math.PI * t);
        col.copy(cool).lerp(accent, t).toArray(a.aColor.array as Float32Array, i * 3);
      }
      a.position.needsUpdate = a.aSize.needsUpdate = a.aAlpha.needsUpdate = a.aColor.needsUpdate = true;
      }
      // incidente: alerta e varredura nos 3 repositórios
      const inc = THREE.MathUtils.clamp((lp - 0.62) / 0.3, 0, 1);
      repos.forEach((r, i) => ((r.material as THREE.MeshStandardMaterial).emissiveIntensity = inc > 0 && inc < 1 ? 0.3 + Math.sin(time * 8 + i) * 0.25 : inc >= 1 && i === 2 ? 0.9 : 0));
      (scan.material as THREE.MeshBasicMaterial).opacity = inc > 0 && inc < 1 ? 0.9 : 0;
      scan.position.x = -14 + inc * 28;
    }

    // cidade: clientes acendendo em sequência
    {
      const lp = local[5];
      clients.forEach((c, i) => {
        const on = THREE.MathUtils.clamp(lp * (clients.length + 2) - i, 0, 1);
        c.mat.emissiveIntensity = 0.05 + on * 0.9;
        c.mat.emissive.copy(white).lerp(accent, on);
        c.light.intensity = on * 30;
        c.tag.material.opacity = on;
      });
      drones.forEach((d, i) => { const a = time * d.s + d.o; d.d.position.set(Math.cos(a) * d.r, d.y + Math.sin(time * 2 + i) * 0.6, Math.sin(a) * d.r); d.d.rotation.y += dt * 2; });
    }

    // servidor: LEDs piscando
    if (uS > 5 && uS < 7.2 && Math.random() < 0.6) {
      const i = (Math.random() * LEDS) | 0;
      ledMesh.setColorAt(i, Math.random() < 0.15 ? C('#0a0a0a') : ledColors[Math.floor(Math.random() * (Math.random() < 0.85 ? 1 : 4))]);
      ledMesh.instanceColor!.needsUpdate = true;
    }

    renderer.render(scene, camera);
  }

  if (reduced) { clock.getDelta(); frame(); cancelAnimationFrame(raf); } else frame();

  return {
    setU: (v) => { u = v; if (reduced) { uS = v; frame(); cancelAnimationFrame(raf); } },
    setLocal: (ch, p) => { local[ch] = p; },
    pulseCount: () => pulseTotal,
    setMode: (m) => office.setMode(m),
    setPaused: (p) => { paused = p; },
    dispose: () => { cancelAnimationFrame(raf); ro.disconnect(); removeEventListener('pointermove', onMove); renderer.dispose(); },
  };
}
