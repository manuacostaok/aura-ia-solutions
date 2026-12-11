import * as THREE from "three";

/**
 * Escena 3D de la presentación: el logo de Aura se acuesta y se vuelve el "piso" de anillos de una galaxia, y las
 * webs reales que hicimos giran de pie sobre ese piso como un carrusel. La de adelante se lee entera; las de los
 * costados se acomodan en perspectiva. Todo en aqua sobre el oscuro de la marca, sin brillos ni degradés.
 *
 * Al final del scroll no hay zoom ni nada pegado: el carrusel da una vuelta completa y vuelve a la web principal
 * (la primera de `realCaseIds`), las demás se apagan un poco y la escena se va con el scroll normal.
 *
 * El componente de React (`OrbitHero`) maneja el scroll y el DOM; este módulo solo dibuja y lee el puntero.
 */

export type OrbitSite = { id: string; name: string; url: string; image: string };

export type OrbitState = {
  /** Web que está adelante del carrusel. */
  front: number;
  /** Web que queda de frente al final del scroll: la principal, salvo que la persona haya girado o tocado el carrusel. */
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

const TAU = Math.PI * 2;
const PLANE_W = 4.8;
const PLANE_H = 3;
const FLOOR = -1.85;
const RADIUS = 9.5;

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
/** Lleva un ángulo al rango (-π, π]. */
const wrap = (a: number) => a - TAU * Math.round(a / TAU);

type Plane = {
  mesh: THREE.Mesh;
  material: THREE.MeshBasicMaterial;
  angle: number;
  hover: number;
  appearAt: number;
  opacity: number;
};

export function createOrbitScene(canvas: HTMLCanvasElement, sites: OrbitSite[], options: { small: boolean }): OrbitScene {
  const { small } = options;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !small, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2));
  renderer.setClearColor(NIGHT, 0);

  const fog = new THREE.Fog(NIGHT, 20, 50);
  const scene = new THREE.Scene();
  scene.fog = fog;

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
  const ring = new THREE.Group();
  const floor = new THREE.Group();
  const logo = new THREE.Group();
  scene.add(ring, floor, logo);

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T) => {
    disposables.push(item);
    return item;
  };

  /* ---------- Logo: tres anillos con la abertura arriba y el punto central ---------- */

  const gap = (21.5 * Math.PI) / 180;
  const arc = TAU - gap * 2;
  const tube = 0.11;
  // Color plano, sin luces: el logo es de una sola tinta.
  const logoMaterial = track(new THREE.MeshBasicMaterial({ color: AQUA, transparent: true }));
  const capGeometry = track(new THREE.SphereGeometry(tube, 14, 10));
  const logoRings = [1.15, 1.9, 2.65].map((radius) => {
    const holder = new THREE.Group();
    const torus = new THREE.Mesh(track(new THREE.TorusGeometry(radius, tube, 14, 120, arc)), logoMaterial);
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
  const logoDot = new THREE.Mesh(track(new THREE.SphereGeometry(0.42, 28, 20)), logoMaterial);
  logo.add(logoDot);

  /* ---------- Piso: los anillos del logo extendidos, y la pista donde giran las webs ---------- */

  const lineMaterial = track(new THREE.LineBasicMaterial({ color: AQUA, transparent: true, opacity: 0 }));
  const trackMaterial = track(new THREE.LineBasicMaterial({ color: AQUA, transparent: true, opacity: 0 }));
  const circle = (r: number) => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i < 200; i++) {
      const a = (i / 200) * TAU;
      points.push(new THREE.Vector3(Math.cos(a) * r, FLOOR, Math.sin(a) * r));
    }
    return track(new THREE.BufferGeometry().setFromPoints(points));
  };
  for (const r of [2.4, 4, 5.6, 7.2]) floor.add(new THREE.LineLoop(circle(r), lineMaterial));
  floor.add(new THREE.LineLoop(circle(RADIUS), trackMaterial));
  floor.add(new THREE.LineLoop(circle(RADIUS + 2.6), lineMaterial));

  /* ---------- Galaxia: polvo estelar en tres brazos, sobre el piso ---------- */

  const dustCount = small ? 700 : 1700;
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    const arm = i % 3;
    const radius = Math.pow(Math.random(), 0.7) * 26 + 3;
    const angle = radius * 0.34 + arm * (TAU / 3) + (Math.random() - 0.5) * (0.5 + radius * 0.03);
    dustPositions[i * 3] = Math.cos(angle) * radius;
    dustPositions[i * 3 + 1] = FLOOR + (Math.random() - 0.5) * (0.6 + radius * 0.05);
    dustPositions[i * 3 + 2] = Math.sin(angle) * radius;
  }
  const dustGeometry = track(new THREE.BufferGeometry());
  dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
  const dustMaterial = track(
    new THREE.PointsMaterial({ color: AQUA, size: small ? 0.12 : 0.1, transparent: true, opacity: 0, depthWrite: false }),
  );
  const dust = new THREE.Points(dustGeometry, dustMaterial);
  floor.add(dust);

  /* ---------- Webs reales: planos de pie con la captura y un marco fino ---------- */

  const planeGeometry = track(new THREE.PlaneGeometry(PLANE_W, PLANE_H));
  const frameGeometry = track(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-PLANE_W / 2, -PLANE_H / 2, 0.01),
      new THREE.Vector3(PLANE_W / 2, -PLANE_H / 2, 0.01),
      new THREE.Vector3(PLANE_W / 2, PLANE_H / 2, 0.01),
      new THREE.Vector3(-PLANE_W / 2, PLANE_H / 2, 0.01),
    ]),
  );
  const frameOpacity = 0.95;
  const frameMaterial = track(new THREE.LineBasicMaterial({ color: AQUA, transparent: true, opacity: frameOpacity }));
  const loader = new THREE.TextureLoader();

  const count = sites.length;
  const planes: Plane[] = sites.map((site, index) => {
    const material = track(new THREE.MeshBasicMaterial({ color: SURFACE, transparent: true, fog: true }));
    loader.load(site.image, (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 8;
      material.map = texture;
      material.color.set(0xffffff);
      material.needsUpdate = true;
      disposables.push(texture);
    });
    const mesh = new THREE.Mesh(planeGeometry, material);
    mesh.userData.index = index;
    mesh.visible = false;
    mesh.add(new THREE.LineLoop(frameGeometry, frameMaterial));
    ring.add(mesh);
    return { mesh, material, angle: (index / count) * TAU, hover: 0, appearAt: 0.1 + index * 0.012, opacity: 0 };
  });

  /* ---------- Estado e interacción ---------- */

  const state: OrbitState = { front: 0, dive: 0, ready: false };
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  const raycaster = new THREE.Raycaster();
  let dragging = false;
  let moved = 0;
  let lastX = 0;
  let userYaw = 0;
  let spinVelocity = 0;
  let hover: number | null = null;
  let focusSpin: number | null = null;
  /* Si la persona giró el carrusel o tocó una web, el final respeta su elección; si no, siempre cierra con la principal (la primera). */
  let chosenByUser = false;
  let width = 1;
  let height = 1;
  let spin = 0;

  const pick = (clientX: number, clientY: number) => {
    const rect = canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(((clientX - rect.left) / rect.width) * 2 - 1, -(((clientY - rect.top) / rect.height) * 2 - 1));
    raycaster.setFromCamera(ndc, camera);
    const targets = planes.filter((plane) => plane.mesh.visible && plane.opacity > 0.5).map((plane) => plane.mesh);
    const hit = raycaster.intersectObjects(targets, false)[0];
    return hit ? (hit.object.userData.index as number) : null;
  };

  const facingOf = (index: number) => Math.cos(planes[index].angle + spin);

  const onPointerDown = (event: PointerEvent) => {
    dragging = true;
    moved = 0;
    lastX = event.clientX;
    focusSpin = null;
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
      if (moved > 12) chosenByUser = true;
      userYaw += dx * 0.0055;
      spinVelocity = dx * 0.0055;
      return;
    }
    if (event.pointerType === "mouse") {
      hover = pick(event.clientX, event.clientY);
      canvas.style.cursor = hover === null ? "grab" : "pointer";
    }
  };

  const onPointerUp = (event: PointerEvent) => {
    const wasDragging = dragging;
    dragging = false;
    canvas.style.cursor = hover === null ? "grab" : "pointer";
    if (!wasDragging || moved > 8) return;
    const hit = pick(event.clientX, event.clientY);
    if (hit === null) return;
    if (facingOf(hit) > 0.93) {
      window.open(sites[hit].url, "_blank", "noopener,noreferrer");
    } else {
      // Una web de costado: la trae al frente.
      focusSpin = spin + wrap(-planes[hit].angle - spin);
      chosenByUser = true;
    }
  };

  /** El navegador tomó el gesto (scroll vertical): no cuenta como toque. */
  const onPointerCancel = () => {
    dragging = false;
    canvas.style.cursor = "grab";
  };

  const onPointerLeave = () => {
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

  const camPos = new THREE.Vector3();
  const lookTarget = new THREE.Vector3();
  const origin = new THREE.Vector3(0, 0, 0);
  const introCam = new THREE.Vector3(0, 2.6, 25);
  const layoutCam = new THREE.Vector3();
  const layoutLook = new THREE.Vector3();
  const flatQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
  const billboardQuat = new THREE.Quaternion();
  const tiltQuat = new THREE.Quaternion();
  const tiltEuler = new THREE.Euler();
  const introLogo = new THREE.Vector3(0, 3.7, 0);
  const flatLogo = new THREE.Vector3(0, FLOOR + 0.02, 0);
  let last = 0;
  let orbitClock = 0;
  let startedAt = -1;
  let diveLocked = false;

  const frame = (time: number, p: number) => {
    if (startedAt < 0) startedAt = time;
    const dt = Math.min(0.05, last === 0 ? 0.016 : time - last);
    last = time;
    const intro = time - startedAt;
    const aspect = width / height;
    const portrait = aspect < 0.95;
    const half = Math.tan((camera.fov * Math.PI) / 360);

    const toLayout = smoothstep(0.1, 0.3, p);
    const settle = smoothstep(0.8, 0.97, p);

    /* Giro: solo con el carrusel visible. Se frena al señalar una web y al acercarse a la que se va a abrir. */
    const idle = hover === null && !dragging && focusSpin === null ? 1 : 0;
    orbitClock += dt * 0.07 * idle * smoothstep(0.18, 0.3, p) * (1 - smoothstep(0.62, 0.78, p));
    if (!dragging) {
      userYaw += spinVelocity;
      spinVelocity *= 0.94;
    }
    pointer.sx += (pointer.x - pointer.sx) * 0.06;
    pointer.sy += (pointer.y - pointer.sy) * 0.06;

    /* Una vuelta completa con el scroll: pasan todas las webs y vuelve a quedar de frente la principal (la primera), igual que al aparecer. */
    const scrollSpin = TAU * smoothstep(0.28, 0.74, p);
    spin = userYaw + orbitClock + scrollSpin;

    if (focusSpin !== null) {
      const delta = focusSpin - spin;
      userYaw += delta * Math.min(1, dt * 5);
      if (Math.abs(delta) < 0.002) focusSpin = null;
    }

    /* La web de adelante: la que queda de frente a la cámara. */
    let front = state.front;
    let best = -2;
    planes.forEach((plane, i) => {
      const facing = Math.cos(plane.angle + spin);
      if (facing > best) {
        best = facing;
        front = i;
      }
    });
    if (!diveLocked) state.front = front;
    diveLocked = p > 0.76;
    if (!diveLocked) state.dive = chosenByUser ? state.front : 0;

    /* Al acercarse el final, el carrusel se acomoda para dejar esa web exactamente de frente. */
    const align = smoothstep(0.58, 0.78, p);
    if (align > 0) {
      const delta = wrap(-planes[state.dive].angle - spin);
      userYaw += delta * Math.min(1, dt * 4) * align;
    }
    spin = userYaw + orbitClock + scrollSpin;
    ring.rotation.y = spin;

    /* Logo: de frente al principio, después se acuesta y se vuelve el piso del carrusel. */
    const flat = smoothstep(0.08, 0.3, p);
    billboardQuat.copy(camera.quaternion);
    tiltEuler.set(-pointer.sy * 0.22, pointer.sx * 0.36, 0);
    tiltQuat.setFromEuler(tiltEuler);
    billboardQuat.multiply(tiltQuat);
    logo.quaternion.copy(billboardQuat).slerp(flatQuat, flat);
    logo.position.lerpVectors(introLogo, flatLogo, flat);
    logo.scale.setScalar(lerp(portrait ? 0.95 : 1.1, 1.95, flat));
    logoRings.forEach((holder, i) => {
      const k = easeOutCubic(clamp01((intro - 0.15 - i * 0.3) / 0.9));
      holder.scale.setScalar(lerp(0.78, 1, k));
      holder.rotation.z = Math.sin(time * 0.3 + i * 1.4) * 0.045;
    });
    logoDot.scale.setScalar(easeOutBack(clamp01((intro - 1.0) / 0.6)));
    logoMaterial.opacity = clamp01(intro / 0.8) * (1 - smoothstep(0.22, 0.34, p));

    lineMaterial.opacity = 0.34 * smoothstep(0.16, 0.34, p);
    trackMaterial.opacity = 0.75 * smoothstep(0.16, 0.34, p);
    dustMaterial.opacity = 0.6 * clamp01(intro / 2.2);
    dust.rotation.y = time * 0.01;

    /* Cámara: de la vista de presentación a la del carrusel, con un poco de paralaje con el puntero. */
    const d = Math.max(12.1, PLANE_W / (0.68 * 2 * half * aspect));
    const camZ = RADIUS + d;
    const camY = 3;
    const fy = portrait ? 0.7 : 0.66;
    const angPlane = -Math.atan(camY / d);
    const angAxis = angPlane - Math.atan((0.5 - fy) * 2 * half);
    layoutCam.set(0, camY, camZ);
    layoutLook.set(0, camY + camZ * Math.tan(angAxis), 0);

    camPos.lerpVectors(introCam, layoutCam, toLayout);
    lookTarget.lerpVectors(origin, layoutLook, toLayout);
    camPos.x += pointer.sx * 1.6 * toLayout;
    camPos.y += pointer.sy * 0.7 * toLayout;

    /* Webs: salen del centro del logo, se paran sobre el piso y giran. */
    planes.forEach((plane, i) => {
      const appear = clamp01((p - plane.appearAt) / 0.14);
      const facing = Math.cos(plane.angle + spin);
      plane.hover += ((hover === i ? 1 : 0) - plane.hover) * 0.15;
      const r = RADIUS * easeOutCubic(appear) + plane.hover * 0.5;
      plane.mesh.position.set(Math.sin(plane.angle) * r, 0, Math.cos(plane.angle) * r);
      plane.mesh.rotation.y = plane.angle;
      plane.mesh.scale.setScalar(Math.max(0.0001, easeOutBack(appear) * (1 + plane.hover * 0.04)));
      let opacity = clamp01((facing + 0.1) / 0.55) * clamp01(appear * 1.6);
      if (settle > 0 && i !== state.dive) opacity *= 1 - settle * 0.7;
      plane.opacity = opacity;
      plane.material.opacity = opacity;
      plane.mesh.visible = opacity > 0.01;
    });

    frameMaterial.opacity = frameOpacity;
    /* Final: sin acercar la cámara. Cuando el texto ya se fue, la escena sube un poco para que el carrusel quede centrado. */
    if (settle > 0) {
      const lift = (portrait ? 0.2 : 0.08) * 2 * half * d * settle;
      camPos.y -= lift;
      lookTarget.y -= lift;
    }

    fog.near = camPos.z - 2;
    fog.far = camPos.z + 24;
    camera.position.copy(camPos);
    camera.lookAt(lookTarget);
    camera.updateMatrixWorld();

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
