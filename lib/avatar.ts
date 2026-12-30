import {
  CapsuleGeometry, CircleGeometry, Color, CylinderGeometry, DirectionalLight, DoubleSide, Group, HemisphereLight, LatheGeometry,
  Mesh, MeshStandardMaterial, PerspectiveCamera, Scene, Shape, ShapeGeometry, SphereGeometry, TorusGeometry,
  Vector2, Vector3, WebGLRenderer, type BufferGeometry, type Material, type Object3D,
} from "three";

// The 3D you on the hero card, built from simple shapes so there is no model file to load.
// To use a real model later, load a .glb here with GLTFLoader and add it in place of buildAvatar().

const LOOK = {
  turn: 0.55, // how far the head turns towards the mouse
  nod: 0.3, // how far it looks up and down
  follow: 0.07, // how quickly it catches up. Higher = snappier
};

const COLOURS = {
  skin: "#E7B48E",
  blush: "#EE9A84",
  hair: "#1B1517",
  suit: "#1C1F28",
  lapel: "#272B36",
  shirt: "#F4F5F7",
  collar: "#E2E5EA",
  frame: "#3A3B43",
  eye: "#1B1517",
  mouth: "#9A4A3E",
};

type Parts = { root: Group; head: Group; body: Group; eyes: Mesh[] };

const mat = (color: string, extra: Partial<ConstructorParameters<typeof MeshStandardMaterial>[0]> = {}) =>
  new MeshStandardMaterial({ color: new Color(color), roughness: 0.6, ...extra });

// A point on the face: the head is an egg 1 wide, 1.1 tall and 0.98 deep.
const surf = (x: number, y: number) => 0.98 * Math.sqrt(Math.max(0, 1 - x * x - (y / 1.1) ** 2));

function add(parent: Object3D, geo: BufferGeometry, material: Material, pos: [number, number, number], scale?: [number, number, number]) {
  const m = new Mesh(geo, material);
  m.position.set(...pos);
  if (scale) m.scale.set(...scale);
  parent.add(m);
  return m;
}

// A thin rod from a to b, for the arms of the glasses.
function rod(parent: Object3D, a: Vector3, b: Vector3, r: number, material: Material) {
  const m = new Mesh(new CylinderGeometry(r, r, a.distanceTo(b), 8), material);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), b.clone().sub(a).normalize());
  parent.add(m);
}

const flat = (points: [number, number][]) => new ShapeGeometry(new Shape(points.map(([x, y]) => new Vector2(x, y))));

function buildAvatar(): Parts {
  const m = {
    skin: mat(COLOURS.skin), hair: mat(COLOURS.hair, { roughness: 0.45 }), suit: mat(COLOURS.suit, { roughness: 0.75 }),
    lapel: mat(COLOURS.lapel, { roughness: 0.7, side: DoubleSide }), shirt: mat(COLOURS.shirt, { side: DoubleSide }),
    collar: mat(COLOURS.collar, { side: DoubleSide }), frame: mat(COLOURS.frame, { metalness: 0.6, roughness: 0.3 }),
    lens: mat("#D6EEFF", { transparent: true, opacity: 0.16, roughness: 0, side: DoubleSide }),
    eye: mat(COLOURS.eye, { roughness: 0.2 }), shine: mat("#FFFFFF", { roughness: 0.1 }), mouth: mat(COLOURS.mouth),
    blush: mat(COLOURS.blush, { transparent: true, opacity: 0.35 }),
  };
  const root = new Group();

  /* ---------- body: suit, shoulders, shirt, lapels ---------- */
  const body = new Group();
  root.add(body);
  // The suit is one smooth outline (neck, shoulders, chest) spun round, then flattened front to back.
  const outline = [[0, -0.2], [0.38, -0.2], [0.75, -0.3], [1.05, -0.4], [1.25, -0.55], [1.38, -0.75], [1.45, -1], [1.5, -1.5], [1.6, -3.6], [0, -3.6]];
  add(body, new LatheGeometry(outline.map(([r, y]) => new Vector2(r, y)), 48), m.suit, [0, 0, 0], [1, 1, 0.56]);
  add(body, new CylinderGeometry(0.36, 0.4, 0.75, 24), m.skin, [0, -0.2, 0]);

  // The front of the suit leans back slightly, so the shirt and lapels lean with it.
  const front = new Group();
  front.position.set(0, -0.5, 0.75);
  front.rotation.x = -0.116;
  body.add(front);
  front.add(new Mesh(flat([[-0.3, 0], [0.3, 0], [0, -1.35]]), m.shirt));
  for (const s of [-1, 1]) {
    const lapel = new Mesh(flat([[s * -0.3, 0], [s * -0.52, -0.04], [s * -0.2, -0.9], [0, -1.35]]), m.lapel);
    lapel.position.z = 0.004;
    front.add(lapel);
    const collar = new Mesh(flat([[s * 0.02, 0.02], [s * 0.36, 0.1], [s * 0.16, -0.32]]), m.collar);
    collar.position.z = 0.012;
    front.add(collar);
  }

  /* ---------- head: turns from the neck ---------- */
  const head = new Group();
  head.position.set(0, -0.15, 0);
  root.add(head);
  const face = new Group();
  face.position.set(0, 1.0, 0);
  head.add(face);

  add(face, new SphereGeometry(1, 48, 32), m.skin, [0, 0, 0], [1, 1.1, 0.98]);
  for (const s of [-1, 1]) add(face, new SphereGeometry(0.24, 20, 12), m.skin, [s * 0.98, 0.05, 0], [0.55, 1, 0.8]);

  // Hair: a cap tipped back, a swept fringe, and a little volume on top.
  const cap = add(face, new SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.5), m.hair, [0, 0.02, 0], [1.06, 1.15, 1.04]);
  cap.rotation.x = -0.35;
  for (const [x, y] of [[-0.5, 0.58], [-0.1, 0.64], [0.32, 0.6], [0.66, 0.5]]) {
    const lock = add(face, new SphereGeometry(0.36, 20, 12), m.hair, [x, y, surf(x, y) + 0.04], [1.5, 0.5, 0.75]);
    lock.rotation.set(-0.55, Math.atan2(x, surf(x, y)), -0.32);
  }
  add(face, new SphereGeometry(0.7, 32, 16), m.hair, [0, 0.82, 0.12], [1.45, 0.5, 1.3]);

  // Eyes with a highlight, so they read as alive.
  const eyes: Mesh[] = [];
  for (const s of [-1, 1]) {
    const eye = add(face, new SphereGeometry(0.1, 20, 12), m.eye, [s * 0.36, 0.05, 0.9], [1, 1.2, 0.5]);
    add(eye, new SphereGeometry(0.028, 8, 6), m.shine, [0.035, 0.04, 0.09]);
    eyes.push(eye);
    const brow = add(face, new CapsuleGeometry(0.035, 0.22, 4, 8), m.hair, [s * 0.37, 0.33, surf(0.37, 0.33) + 0.02]);
    brow.rotation.z = Math.PI / 2 + s * 0.08;
    const blush = add(face, new CircleGeometry(0.13, 24), m.blush, [s * 0.55, -0.28, surf(0.55, -0.28) + 0.005]);
    blush.rotation.y = Math.atan2(s * 0.55, surf(0.55, -0.28));
  }
  add(face, new SphereGeometry(0.09, 16, 12), m.skin, [0, -0.2, surf(0, -0.2) + 0.03], [1, 0.85, 0.9]);
  const mouth = add(face, new TorusGeometry(0.13, 0.024, 8, 24, Math.PI), m.mouth, [0, -0.5, surf(0, -0.5)]);
  mouth.rotation.z = Math.PI;

  // Glasses: round rims, a bridge and arms back to the ears.
  for (const s of [-1, 1]) {
    add(face, new TorusGeometry(0.25, 0.022, 12, 48), m.frame, [s * 0.37, 0.05, 0.99]);
    add(face, new CircleGeometry(0.25, 32), m.lens, [s * 0.37, 0.05, 0.985]);
    rod(face, new Vector3(s * 0.62, 0.1, 0.97), new Vector3(s * 0.99, 0.2, 0.1), 0.018, m.frame);
  }
  rod(face, new Vector3(-0.12, 0.1, 1.0), new Vector3(0.12, 0.1, 1.0), 0.018, m.frame);

  return { root, head, body, eyes };
}

export function mountAvatar(host: HTMLElement, { animate, onReady }: { animate: boolean; onReady: () => void }) {
  let renderer: WebGLRenderer;
  try {
    // Sharp screens already hide jagged edges, so smoothing is only paid for where it shows.
    renderer = new WebGLRenderer({ antialias: devicePixelRatio < 2, alpha: true, powerPreference: "low-power" });
  } catch {
    return null; // no WebGL: the caller shows the photo instead
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); // sharp enough on a small card, much lighter than 2x
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 0.8, 0.1, 50);
  camera.position.set(0, 0.35, 8.2);
  camera.lookAt(0, 0.2, 0);
  scene.add(new HemisphereLight(0xffffff, 0x8a8290, 1.3));
  const key = new DirectionalLight(0xffffff, 2.2);
  key.position.set(3, 4, 6);
  const fill = new DirectionalLight(0xfff1e6, 0.8); // from below the camera, so the chin isn't grey
  fill.position.set(0, -2, 7);
  const rim = new DirectionalLight(0xbde9ff, 1.6);
  rim.position.set(-4, 2, -3);
  scene.add(key, fill, rim);

  const avatar = buildAvatar();
  scene.add(avatar.root);
  // Parts never move on their own (only their groups do), so skip recomputing them every frame.
  avatar.root.traverse((o) => {
    if (o instanceof Mesh && !avatar.eyes.includes(o)) { o.updateMatrix(); o.matrixAutoUpdate = false; }
  });

  // The card changes size every frame while it flies. Resizing the drawing surface is slow, so it
  // only happens for big changes and once the card settles; CSS stretches the picture in between.
  // The camera always matches the card's shape, so nothing looks squashed.
  const box = { w: host.clientWidth, h: host.clientHeight };
  const drawn = { w: 0, h: 0 };
  let settle = 0;
  const resize = () => {
    if (!box.w || !box.h) return;
    renderer.setSize(box.w, box.h, false);
    drawn.w = box.w; drawn.h = box.h;
  };
  const fit = () => {
    if (!box.w || !box.h) return;
    if (Math.abs(box.w - drawn.w) > drawn.w * 0.15 || Math.abs(box.h - drawn.h) > drawn.h * 0.15) resize();
    if (camera.aspect !== box.w / box.h) { camera.aspect = box.w / box.h; camera.updateProjectionMatrix(); }
  };
  const watch = new ResizeObserver(([entry]) => {
    box.w = entry.contentRect.width; box.h = entry.contentRect.height;
    clearTimeout(settle);
    settle = window.setTimeout(() => { resize(); fit(); if (!animate) renderer.render(scene, camera); }, 160);
  });
  watch.observe(host);
  resize();
  fit();
  renderer.render(scene, camera);
  onReady();

  // Mouse position across the whole window; on touch screens the head looks around by itself.
  const aim = { x: 0, y: 0, at: -1e9 };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    aim.x = e.clientX / innerWidth * 2 - 1;
    aim.y = e.clientY / innerHeight * 2 - 1;
    aim.at = performance.now();
  };
  addEventListener("pointermove", onMove);

  let frame = 0, last = performance.now(), nextBlink = last + 2500, blinkAt = -1;
  const card = host.parentElement; // the .me face; inside the floating screen it gets .on while shown
  const inSlab = !!card?.closest("#slab");
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (inSlab && !card!.classList.contains("on")) return; // hidden: skip the work
    fit();
    const t = now / 1000;
    const idle = now - aim.at > 4000;
    const tx = idle ? Math.sin(t * 0.5) * 0.35 : aim.x;
    const ty = idle ? Math.sin(t * 0.37) * 0.15 : aim.y;
    // Same speed on 60 Hz and 120 Hz screens.
    const k = 1 - (1 - LOOK.follow) ** (dt * 60);
    const h = avatar.head.rotation, b = avatar.body.rotation;
    h.y += (tx * LOOK.turn - h.y) * k;
    h.x += (ty * LOOK.nod - h.x) * k;
    b.y += (h.y * 0.3 - b.y) * k;
    avatar.head.position.y = -0.15 + Math.sin(t * 1.6) * 0.015; // breathing
    avatar.body.scale.y = 1 + Math.sin(t * 1.6) * 0.006;

    if (now > nextBlink) { blinkAt = now; nextBlink = now + 2500 + Math.random() * 3000; }
    const shut = blinkAt > 0 && now - blinkAt < 140 ? 0.1 : 1.2;
    for (const e of avatar.eyes) e.scale.y = shut;
    renderer.render(scene, camera);
  };
  if (animate) frame = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(frame);
    clearTimeout(settle);
    removeEventListener("pointermove", onMove);
    watch.disconnect();
    scene.traverse((o) => {
      if (o instanceof Mesh) { o.geometry.dispose(); (o.material as Material).dispose(); }
    });
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  };
}
