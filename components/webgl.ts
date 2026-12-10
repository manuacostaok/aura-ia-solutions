import { useSyncExternalStore } from "react";

let capability: boolean | undefined;
const subscribeNothing = () => () => {};

function canUseWebGL() {
  try {
    const probe = document.createElement("canvas");
    return Boolean(probe.getContext("webgl2") || probe.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Sin WebGL, o con movimiento reducido, se muestra la versión estática. Se calcula una sola vez. */
function detect() {
  if (capability === undefined) capability = !window.matchMedia("(prefers-reduced-motion: reduce)").matches && canUseWebGL();
  return capability;
}

/** ¿Se puede mostrar 3D? En el servidor asume que sí, para que el primer HTML sea el de la versión 3D. */
export function useWebGL() {
  return useSyncExternalStore(subscribeNothing, detect, () => true);
}
