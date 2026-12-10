import * as THREE from "three";

/**
 * El isotipo de Aura como un astrolabio: los tres anillos giran en ejes distintos alrededor del punto central,
 * siguen al puntero y se abren con el scroll. Una sola tinta aqua, sin luces.
 */

export type LogoScene = {
  frame: (time: number, scroll: number) => void;
  setPointer: (x: number, y: number) => void;
  resize: (width: number, height: number) => void;
  dispose: () => void;
  ready: () => boolean;
};

const AQUA = 0x87ced2;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function createLogoScene(canvas: HTMLCanvasElement, options: { small: boolean }): LogoScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !options.small, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, options.small ? 1.5 : 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0, 11);

  const group = new THREE.Group();
  scene.add(group);

  const material = new THREE.MeshBasicMaterial({ color: AQUA });
  const geometries: THREE.BufferGeometry[] = [];
  const gap = (21.5 * Math.PI) / 180;
  const arc = Math.PI * 2 - gap * 2;
  const tube = 0.07;

  const holders = [1.2, 2, 2.8].map((radius) => {
    const holder = new THREE.Group();
    const torusGeometry = new THREE.TorusGeometry(radius, tube, 12, 140, arc);
    const capGeometry = new THREE.SphereGeometry(tube, 12, 8);
    geometries.push(torusGeometry, capGeometry);
    const torus = new THREE.Mesh(torusGeometry, material);
    torus.rotation.z = Math.PI / 2 + gap;
    holder.add(torus);
    for (const angle of [Math.PI / 2 + gap, Math.PI / 2 - gap]) {
      const cap = new THREE.Mesh(capGeometry, material);
      cap.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      holder.add(cap);
    }
    group.add(holder);
    return holder;
  });
  const dotGeometry = new THREE.SphereGeometry(0.4, 24, 18);
  geometries.push(dotGeometry);
  group.add(new THREE.Mesh(dotGeometry, material));

  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  let drawn = false;

  return {
    frame: (time, scroll) => {
      pointer.sx += (pointer.x - pointer.sx) * 0.06;
      pointer.sy += (pointer.y - pointer.sy) * 0.06;
      // Cada anillo gira en su propio eje; con el scroll se abren de a poco.
      const open = Math.min(1, Math.max(0, scroll));
      holders[0].rotation.set(lerp(0, 0.5, open), time * 0.55, 0);
      holders[1].rotation.set(time * 0.4, lerp(0, -0.7, open), 0);
      holders[2].rotation.set(lerp(0.3, 1.1, open), 0, time * 0.25);
      group.rotation.set(pointer.sy * 0.5 - 0.2, pointer.sx * 0.7 + open * 1.2, 0);
      renderer.render(scene, camera);
      drawn = true;
    },
    setPointer: (x, y) => {
      pointer.x = x;
      pointer.y = y;
    },
    resize: (w, h) => {
      renderer.setSize(Math.max(1, w), Math.max(1, h), false);
      camera.aspect = Math.max(1, w) / Math.max(1, h);
      camera.updateProjectionMatrix();
    },
    ready: () => drawn,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      material.dispose();
      renderer.dispose();
    },
  };
}
