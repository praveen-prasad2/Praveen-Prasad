import { Color, type Group } from 'three';
import { GRAPH_NODES, colorOf } from '@/lib/graph';
import { getLayout } from '@/lib/layout';

/** Things the 3D components share: the rotating network group, positions and base colours. */
export const scene3d = {
  group: null as Group | null,
  /** Pointer position over the stage, -1…1 (for the gentle camera parallax). */
  pointer: { x: 0, y: 0 },
};

export const POSITIONS = getLayout();
export const BASE_COLORS = GRAPH_NODES.map((n) => new Color(colorOf(n)));
/** World radius of a size-1 node. */
export const NODE_RADIUS = 0.2;
/** Fog: nodes fade into the background between these distances from the camera. */
export const FOG = { color: '#0B1215', near: 18, far: 44 };
export const CAMERA_DISTANCE = 27;

const colorCache = new Map<string, Color>();
export const colorFor = (hex: string) => {
  let c = colorCache.get(hex);
  if (!c) colorCache.set(hex, (c = new Color(hex)));
  return c;
};
