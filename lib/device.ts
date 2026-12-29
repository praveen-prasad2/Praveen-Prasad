import type { Renderer } from './store';

/**
 * Picks how to draw the network on this device:
 *   3d       desktop: full scene with bloom, devicePixelRatio up to 2
 *   3d-lite  tablets: the 3D scene without bloom, lower pixel ratio, fewer signals
 *   2d       phones, low-power devices and browsers without WebGL2: a canvas version of the same network
 */
export function detectRenderer(): Renderer {
  const w = window.innerWidth;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const nav = navigator as Navigator & { deviceMemory?: number };
  const lowPower = (nav.hardwareConcurrency ?? 8) <= 4 && (nav.deviceMemory ?? 8) <= 4;
  if (w < 768 || (coarse && w < 1024) || lowPower || !hasWebGL2()) return '2d';
  if (coarse || w < 1200) return '3d-lite';
  return '3d';
}

function hasWebGL2() {
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
}

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Phones start in Classic view (the 2D network is one tap away). */
export const startsClassic = () => window.innerWidth < 768;
