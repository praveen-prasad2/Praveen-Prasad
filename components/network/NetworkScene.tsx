'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import { Vector3, type Group, type PerspectiveCamera } from 'three';
import { GRAPH_NODES, sizeOf } from '@/lib/graph';
import { frame, live } from '@/lib/engine';
import { screen } from '@/lib/screen';
import { useNetwork } from '@/lib/store';
import CameraRig from './CameraRig';
import Connections from './Connections';
import { syncLabels } from './Labels';
import Nodes from './Nodes';
import Signals from './Signals';
import StatusRings from './StatusRings';
import { CAMERA_DISTANCE, FOG, NODE_RADIUS, POSITIONS, scene3d } from './shared';

const N = GRAPH_NODES.length;

/** Runs the shared engine every frame (first, before the camera and meshes update). */
function Brain() {
  useFrame((_, dt) => frame(Math.min(dt, 0.05)), -3);
  return null;
}

/** After the camera moves: where is every node on screen? Feeds picking, labels and keyboard navigation. */
function Projector() {
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const size = useThree((s) => s.size);
  const v = useMemo(() => new Vector3(), []);
  useFrame(() => {
    const g = scene3d.group;
    if (!g) return;
    g.updateMatrixWorld();
    const focal = size.height / 2 / Math.tan((camera.fov * Math.PI) / 360);
    for (let i = 0; i < N; i++) {
      v.set(POSITIONS[i * 3], POSITIONS[i * 3 + 1], POSITIONS[i * 3 + 2]).applyMatrix4(g.matrixWorld);
      const distance = v.distanceTo(camera.position);
      v.project(camera);
      if (v.z > 1 || live.scale[i] < 0.05) {
        screen.r[i] = 0;
        continue;
      }
      screen.x[i] = ((v.x + 1) / 2) * size.width;
      screen.y[i] = ((1 - v.y) / 2) * size.height;
      screen.r[i] = (NODE_RADIUS * sizeOf(GRAPH_NODES[i]) * live.scale[i] * focal) / distance;
      screen.depth[i] = 1 - Math.min(1, Math.max(0, (distance - FOG.near) / (FOG.far - FOG.near))) * 0.85;
    }
    syncLabels();
  }, -1);
  return null;
}

/** Tells the page when the first frame is on screen, and pauses rendering while the canvas is covered. */
function Lifecycle() {
  const setFrameloop = useThree((s) => s.setFrameloop);
  const visible = useNetwork((s) => s.stageVisible || s.mode === 'explore');
  const set = useNetwork((s) => s.set);
  const fired = useRef(false);
  useFrame(() => {
    if (fired.current) return;
    fired.current = true;
    requestAnimationFrame(() => set({ ready: true }));
  });
  useEffect(() => setFrameloop(visible ? 'always' : 'never'), [visible, setFrameloop]);
  return null;
}

/**
 * The 3D network: React Three Fiber canvas with fog, instanced nodes/signals, line connections and
 * (on desktop) a bloom pass that only catches the bright nodes and signals.
 */
export default function NetworkScene({ lite }: { lite: boolean }) {
  const glow = lite ? 1.25 : 2;
  return (
    <Canvas
      dpr={[1, lite ? 1.5 : 2]}
      camera={{ fov: 42, near: 0.1, far: 120, position: [0, 0, CAMERA_DISTANCE] }}
      gl={{ antialias: !lite, powerPreference: 'high-performance', alpha: false, stencil: false }}
      aria-hidden="true"
      className="!absolute inset-0"
    >
      <color attach="background" args={['#05080A']} />
      <fog attach="fog" args={[FOG.color, FOG.near, FOG.far]} />
      <Brain />
      <CameraRig />
      <group ref={(g: Group | null) => void (scene3d.group = g)}>
        <Connections glow={lite ? 1 : 1.25} />
        <Nodes glow={glow} />
        <StatusRings glow={glow} />
        <Signals glow={lite ? 1 : 1.6} />
      </group>
      <Projector />
      <Lifecycle />
      {!lite && (
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur luminanceThreshold={1} luminanceSmoothing={0.2} intensity={1.1} radius={0.7} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
