import * as THREE from "three";

/**
 * Escena 3D de la presentación: el logo de Aura en el centro, las webs reales orbitando sobre sus anillos
 * y polvo estelar en espiral (la galaxia). Todo en aqua sobre el oscuro de la marca, sin brillos ni degradés.
 *
 * El componente de React (`OrbitHero`) maneja el scroll y el DOM; este módulo solo dibuja y lee el puntero.
 */

export type OrbitSite = { id: string; name: string; url: string; image: string };

export type OrbitState = {
  /** Sitio con etiqueta visible (por hover o por toque). */
  active: number | null;
  labelX: number;
  labelY: number;
  /** El puntero está sobre la etiqueta: la órbita se mantiene quieta para poder tocarla. */
  labelHover: boolean;
  /** Sitio al que la cámara entra al final del scroll. */
  dive: number;
  /** La escena ya dibujó su primer cuadro. */
  ready: boolean;
};

export type OrbitScene = {
  state: OrbitState;
  frame: (time: number, progress: number) => void;
  resize: (width: number, height: number) => void;
  dispose: () => void;
};

const AQUA = 0x87ced2;
const NIGHT = 0x0b1318;
const SURFACE = 0x132028;

const PLANE_W = 5.6;
const PLANE_H = 3.5;

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

type RingDef = { r: number; count: number; speed: number };

const WIDE_RINGS: RingDef[] = [
  { r: 5.6, count: 3, speed: 0.05 },
  { r: 8.2, count: 3, speed: -0.036 },
  { r: 10.8, count: 4, speed: 0.027 },
];

const SMALL_RINGS: RingDef[] = [
  { r: 5.4, count: 4, speed: 0.05 },
  { r: 8.2, count: 6, speed: -0.034 },
];

type Plane = {
  mesh: THREE.Mesh;
  material: THREE.MeshBasicMaterial;
  ring: RingDef;
  angle: number;
  hoverScale: number;
  appearAt: number;
};

export function createOrbitScene(canvas: HTMLCanvasElement, sites: OrbitSite[], options: { small: boolean }): OrbitScene {
  const { small } = options;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !small, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2));
  renderer.setClearColor(NIGHT, 0);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(NIGHT, 21, 56);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
  const system = new THREE.Group();
  const ringGroup = new THREE.Group();
  const logo = new THREE.Group();
  scene.add(system);
  system.add(ringGroup, logo);

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T) => {
    disposables.push(item);
    return item;
  };

  /* ---------- Logo: tres anillos con la abertura arriba y el punto central ---------- */

  const gap = (21.5 * Math.PI) / 180;
  const arc = Math.PI * 2 - gap * 2;
  const tube = 0.11;
  const logoMaterial = track(
    // Color plano, sin luces: el logo es de una sola tinta.
    new THREE.MeshBasicMaterial({ color: AQUA, transparent: true }),
  );
  const capGeometry = track(new THREE.SphereGeometry(tube, 14, 10));
  const logoRings = [1.15, 1.9, 2.65].map((radius) => {
    const holder = new THREE.Group();
    const torusGeometry = track(new THREE.TorusGeometry(radius, tube, 14, 120, arc));
    const torus = new THREE.Mesh(torusGeometry, logoMaterial);
    torus.rotation.z = Math.PI / 2 + gap;
    holder.add(torus);
    for (const angle of [Math.PI / 2 + gap, Math.PI / 2 - gap]) {
      const cap = new THREE.Mesh(capGeometry, logoMaterial);
      cap.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      holder.add(cap);
    }
    logo.add(holder);
    return holder;
  });
  const dotGeometry = track(new THREE.SphereGeometry(0.42, 28, 20));
  const logoDot = new THREE.Mesh(dotGeometry, logoMaterial);
  logo.add(logoDot);

  /* ---------- Anillos de órbita (líneas finas) ---------- */

  const rings = small ? SMALL_RINGS : WIDE_RINGS;
  const lineMaterial = track(new THREE.LineBasicMaterial({ color: AQUA, transparent: true, opacity: 0.32 }));
  for (const ring of rings) {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i < 180; i++) {
      const a = (i / 180) * Math.PI * 2;
      points.push(new THREE.Vector3(Math.cos(a) * ring.r, Math.sin(a) * ring.r, 0));
    }
    const geometry = track(new THREE.BufferGeometry().setFromPoints(points));
    ringGroup.add(new THREE.LineLoop(geometry, lineMaterial));
  }

  /* ---------- Galaxia: polvo estelar en tres brazos ---------- */

  const dustCount = small ? 650 : 1500;
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    const arm = i % 3;
    const radius = Math.pow(Math.random(), 0.62) * 16 + 1.6;
    const angle = radius * 0.42 + arm * ((Math.PI * 2) / 3) + (Math.random() - 0.5) * (0.5 + radius * 0.035);
    dustPositions[i * 3] = Math.cos(angle) * radius;
    dustPositions[i * 3 + 1] = Math.sin(angle) * radius;
    dustPositions[i * 3 + 2] = (Math.random() - 0.5) * (0.7 + radius * 0.08);
  }
  const dustGeometry = track(new THREE.BufferGeometry());
  dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
  const dustMaterial = track(
    new THREE.PointsMaterial({ color: AQUA, size: small ? 0.1 : 0.08, transparent: true, opacity: 0.6, depthWrite: false }),
  );
  const dust = new THREE.Points(dustGeometry, dustMaterial);
  ringGroup.add(dust);

  /* ---------- Webs reales: planos con la captura y un marco fino ---------- */

  const planeGeometry = track(new THREE.PlaneGeometry(PLANE_W, PLANE_H));
  const frameGeometry = track(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-PLANE_W / 2, -PLANE_H / 2, 0.01),
      new THREE.Vector3(PLANE_W / 2, -PLANE_H / 2, 0.01),
      new THREE.Vector3(PLANE_W / 2, PLANE_H / 2, 0.01),
      new THREE.Vector3(-PLANE_W / 2, PLANE_H / 2, 0.01),
    ]),
  );
  const frameOpacity = 0.9;
  const frameMaterial = track(new THREE.LineBasicMaterial({ color: AQUA, transparent: true, opacity: frameOpacity }));
  const loader = new THREE.TextureLoader();

  const planes: Plane[] = [];
  const slots = rings.flatMap((ring, ringIndex) =>
    Array.from({ length: ring.count }, (_, j) => ({ ring, angle: (j / ring.count) * Math.PI * 2 + ringIndex * 0.8 })),
  );
  sites.slice(0, slots.length).forEach((site, index) => {
    const material = track(new THREE.MeshBasicMaterial({ color: SURFACE, transparent: true, fog: true }));
    loader.load(site.image, (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 4;
      material.map = texture;
      material.color.set(0xffffff);
      material.needsUpdate = true;
      disposables.push(texture);
    });
    const mesh = new THREE.Mesh(planeGeometry, material);
    mesh.userData.index = index;
    mesh.visible = false;
    mesh.add(new THREE.LineLoop(frameGeometry, frameMaterial));
    system.add(mesh);
    planes.push({ mesh, material, ring: slots[index].ring, angle: slots[index].angle, hoverScale: 1, appearAt: 0.17 + index * 0.012 });
  });

  /* ---------- Estado e interacción ---------- */

  const state: OrbitState = { active: null, labelX: 0, labelY: 0, labelHover: false, dive: 0, ready: false };
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  const raycaster = new THREE.Raycaster();
  let dragging = false;
  let moved = 0;
  let lastX = 0;
  let userYaw = 0;
  let spinVelocity = 0;
  let hover: number | null = null;
  let selected: number | null = null;
  let hoverLeftAt = -10;
  let width = 1;
  let height = 1;

  const pick = (clientX: number, clientY: number) => {
    const rect = canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(((clientX - rect.left) / rect.width) * 2 - 1, -(((clientY - rect.top) / rect.height) * 2 - 1));
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects(planes.filter((p) => p.mesh.visible && p.mesh.scale.x > 0.6).map((p) => p.mesh), false)[0];
    return hit ? (hit.object.userData.index as number) : null;
  };

  const onPointerDown = (event: PointerEvent) => {
    dragging = true;
    moved = 0;
    lastX = event.clientX;
    canvas.setPointerCapture(event.pointerId);
    canvas.style.cursor = "grabbing";
  };

  const onPointerMove = (event: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    if (dragging) {
      const dx = event.clientX - lastX;
      lastX = event.clientX;
      moved += Math.abs(dx);
      userYaw += dx * 0.0045;
      spinVelocity = dx * 0.0045;
      return;
    }
    if (event.pointerType === "mouse") {
      const hit = pick(event.clientX, event.clientY);
      if (hit !== hover) {
        hover = hit;
        if (hit === null) hoverLeftAt = performance.now() / 1000;
      }
      canvas.style.cursor = hit === null ? "grab" : "pointer";
    }
  };

  const onPointerUp = (event: PointerEvent) => {
    const wasDragging = dragging;
    dragging = false;
    canvas.style.cursor = hover === null ? "grab" : "pointer";
    if (!wasDragging || moved > 8) return;
    const hit = pick(event.clientX, event.clientY);
    if (event.pointerType === "mouse") {
      if (hit !== null) window.open(sites[hit].url, "_blank", "noopener,noreferrer");
    } else {
      selected = hit;
    }
  };

  /** El navegador tomó el gesto (scroll vertical): no cuenta como toque. */
  const onPointerCancel = () => {
    dragging = false;
    canvas.style.cursor = "grab";
  };

  const onPointerLeave = () => {
    if (hover !== null) hoverLeftAt = performance.now() / 1000;
    hover = null;
    pointer.x = 0;
    pointer.y = 0;
  };

  canvas.style.cursor = "grab";
  canvas.style.touchAction = "pan-y";
  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointercancel", onPointerCancel);
  canvas.addEventListener("pointerleave", onPointerLeave);

  /* ---------- Cuadro ---------- */

  const tilt = new THREE.Euler();
  const tmp = new THREE.Vector3();
  const worldPos = new THREE.Vector3();
  const lookTarget = new THREE.Vector3();
  const camPos = new THREE.Vector3();
  const up = new THREE.Vector3();
  let last = 0;
  let orbitClock = 0;
  let speed = 1;
  let startedAt = -1;
  let diveLocked = false;

  const frame = (time: number, p: number) => {
    if (startedAt < 0) startedAt = time;
    const dt = Math.min(0.05, last === 0 ? 0.016 : time - last);
    last = time;
    const intro = time - startedAt;
    const aspect = width / height;
    const portrait = aspect < 0.95;

    /* Reloj de la órbita: se frena al pasar sobre una web y antes de entrar a una. */
    const now = performance.now() / 1000;
    const holding = hover !== null || selected !== null || state.labelHover || now - hoverLeftAt < 0.4;
    const target = (holding ? 0.03 : 1) * (1 - smoothstep(0.7, 0.82, p));
    speed += (target - speed) * Math.min(1, dt * 3);
    orbitClock += dt * speed;

    spinVelocity *= dragging ? 0 : 0.94;
    if (!dragging) userYaw += spinVelocity;
    pointer.sx += (pointer.x - pointer.sx) * 0.06;
    pointer.sy += (pointer.y - pointer.sy) * 0.06;

    /* Composición según el scroll */
    const toLayout = smoothstep(0.1, 0.34, p);
    const dive = smoothstep(0.8, 0.97, p);
    // Altura y ancho visibles a la distancia del sistema, para acomodarlo junto al texto en cada pantalla.
    const visH = 2 * 26 * Math.tan((camera.fov * Math.PI) / 360);
    const visW = visH * aspect;
    const outer = rings[rings.length - 1].r;
    const layoutScale = portrait ? Math.min(0.56, (visW * 0.5) / (outer * 1.02)) : Math.min(0.85, (visW * 0.28) / outer);
    const sysScale = lerp(portrait ? 0.95 : 1.1, layoutScale, toLayout) * lerp(1, 1.15, dive);
    const sysX = portrait ? 0 : lerp(0, visW * 0.33, toLayout) * (1 - dive);
    const sysY = portrait ? lerp(3.7, -visH * 0.31, toLayout) * (1 - dive) : lerp(3.7, 0, toLayout) * (1 - dive);
    system.position.set(sysX, sysY, 0);
    system.scale.setScalar(sysScale);

    const yaw = userYaw + (p - 0.3) * 1.1 + Math.sin(time * 0.12) * 0.06;
    tilt.set(lerp(0.8, 0.68, dive), yaw, 0, "YXZ");
    ringGroup.rotation.copy(tilt);
    ringGroup.updateMatrix();
    dust.rotation.z = time * 0.008;

    /* Logo: siempre de frente a la cámara, con un leve giro hacia el puntero */
    logo.quaternion.copy(camera.quaternion);
    logo.rotateY(pointer.sx * 0.38);
    logo.rotateX(-pointer.sy * 0.24);
    logoRings.forEach((holder, i) => {
      const k = easeOutCubic(clamp01((intro - 0.15 - i * 0.3) / 0.9));
      holder.scale.setScalar(lerp(0.78, 1, k));
      holder.rotation.z = Math.sin(time * 0.3 + i * 1.4) * 0.045;
    });
    logoDot.scale.setScalar(easeOutBack(clamp01((intro - 1.0) / 0.6)));
    logoMaterial.opacity = clamp01(intro / 0.8) * (1 - smoothstep(0.86, 0.97, p));
    lineMaterial.opacity = 0.32 * smoothstep(0.12, 0.3, p) * (1 - dive * 0.7);
    dustMaterial.opacity = 0.6 * clamp01(intro / 2.2) * (1 - dive * 0.8);

    /* Cámara */
    const dist = lerp(25, 27, toLayout);
    camPos.set(pointer.sx * 1.6, 2.6 + pointer.sy * 1.0, dist);
    lookTarget.set(0, 0, 0);
    camera.position.copy(camPos);
    camera.lookAt(lookTarget);
    camera.updateMatrixWorld();

    /* Webs: salen del logo, orbitan, miran a la cámara */
    up.set(0, 1, 0).applyQuaternion(camera.quaternion);
    let frontZ = -Infinity;
    let frontIndex = state.dive;
    planes.forEach((plane, i) => {
      const appear = clamp01((p - plane.appearAt) / 0.16);
      plane.mesh.visible = appear > 0.001;
      if (!plane.mesh.visible) return;
      const a = plane.angle + orbitClock * plane.ring.speed * (2 * Math.PI) * 0.5;
      tmp.set(Math.cos(a) * plane.ring.r, Math.sin(a) * plane.ring.r, 0).applyMatrix4(ringGroup.matrix);
      tmp.multiplyScalar(easeOutCubic(appear));
      plane.mesh.position.copy(tmp);
      plane.hoverScale += ((hover === i || selected === i ? 1.16 : 1) - plane.hoverScale) * 0.15;
      plane.mesh.scale.setScalar(Math.max(0.0001, easeOutBack(appear) * plane.hoverScale));
      plane.material.opacity = clamp01(appear * 1.6);
      plane.mesh.quaternion.copy(camera.quaternion);
      plane.mesh.rotateY(-tmp.x * 0.035);
      if (!diveLocked) {
        plane.mesh.getWorldPosition(worldPos);
        if (appear > 0.9 && worldPos.z > frontZ) {
          frontZ = worldPos.z;
          frontIndex = i;
        }
      }
    });
    diveLocked = p > 0.76;
    if (!diveLocked) state.dive = frontIndex;

    /* Entrar a la web de adelante */
    frameMaterial.opacity = frameOpacity;
    if (dive > 0 && planes[state.dive]) {
      planes[state.dive].mesh.getWorldPosition(worldPos);
      // La web ocupa ~68% del alto (o 92% del ancho en celular) y queda arriba, para dejar lugar al texto de abajo.
      const half = Math.tan((camera.fov * Math.PI) / 360);
      const planeScale = sysScale * planes[state.dive].hoverScale;
      const fill = portrait ? 0.92 : 0.62;
      const fit = portrait
        ? (PLANE_W * planeScale) / (fill * 2 * half * aspect)
        : Math.min((PLANE_H * planeScale) / (fill * 2 * half), (PLANE_W * planeScale) / (0.9 * 2 * half * aspect));
      const e = dive * dive * (3 - 2 * dive);
      camera.position.lerp(tmp.set(worldPos.x, worldPos.y, worldPos.z + fit), e);
      // Mirar un poco más abajo que la web la sube en la pantalla.
      lookTarget.lerp(worldPos, e).addScaledVector(up, -(portrait ? 0.1 : 0.08) * 2 * half * fit * e);
      frameMaterial.opacity = frameOpacity * (1 - e);
      camera.lookAt(lookTarget);
      camera.updateMatrixWorld();
      planes.forEach((plane, i) => {
        plane.mesh.quaternion.copy(camera.quaternion);
        if (i !== state.dive) plane.material.opacity *= 1 - e;
      });
    }

    /* Etiqueta: se queda un instante después de salir, para poder tocarla */
    const holdActive = hover ?? selected;
    if (holdActive !== null) state.active = holdActive;
    else if (now - hoverLeftAt > 0.5 && !state.labelHover) state.active = null;
    if (state.active !== null && planes[state.active]?.mesh.visible) {
      const mesh = planes[state.active].mesh;
      mesh.getWorldPosition(worldPos);
      tmp.copy(up).multiplyScalar((-PLANE_H / 2) * mesh.scale.x);
      worldPos.add(tmp).project(camera);
      state.labelX = ((worldPos.x + 1) / 2) * width;
      state.labelY = ((1 - worldPos.y) / 2) * height;
    }

    renderer.render(scene, camera);
    state.ready = true;
  };

  return {
    state,
    frame,
    resize: (w, h) => {
      width = Math.max(1, w);
      height = Math.max(1, h);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    },
    dispose: () => {
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerCancel);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
    },
  };
}
