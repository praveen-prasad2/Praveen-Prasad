'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Color, DoubleSide, Object3D, Quaternion, type InstancedMesh } from 'three';
import { GRAPH_NODES, sizeOf } from '@/lib/graph';
import { live } from '@/lib/engine';
import { BASE_COLORS, NODE_RADIUS, POSITIONS, scene3d } from './shared';

const N = GRAPH_NODES.length;

/**
 * Every node as one instanced sphere (one draw call) plus one instanced outer ring that always faces
 * the camera. Colours are pushed above 1 so the bloom pass picks the nodes up; text is never in the canvas.
 */
export default function Nodes({ glow }: { glow: number }) {
  const spheres = useRef<InstancedMesh>(null!);
  const rings = useRef<InstancedMesh>(null!);
  const camera = useThree((s) => s.camera);
  const tmp = useMemo(() => ({ o: new Object3D(), c: new Color(), q: new Quaternion() }), []);

  // Create the per-instance colour buffers before the first render so the materials compile with them.
  useLayoutEffect(() => {
    for (let i = 0; i < N; i++) {
      spheres.current.setColorAt(i, BASE_COLORS[i]);
      rings.current.setColorAt(i, BASE_COLORS[i]);
    }
  }, []);

  useFrame(() => {
    const g = scene3d.group;
    if (!g) return;
    const { o, c, q } = tmp;
    // Rings face the camera: undo the group's rotation, then take the camera's.
    q.copy(g.quaternion).invert().multiply(camera.quaternion);
    const t = live.time;
    for (let i = 0; i < N; i++) {
      const n = GRAPH_NODES[i];
      const status = !!n.status;
      const flash = live.flash[i];
      const r = live.scale[i] * NODE_RADIUS * sizeOf(n) * (1 + flash * 0.3);
      o.position.set(POSITIONS[i * 3], POSITIONS[i * 3 + 1], POSITIONS[i * 3 + 2]);
      o.quaternion.identity();
      o.scale.setScalar(r || 1e-5);
      o.updateMatrix();
      spheres.current.setMatrixAt(i, o.matrix);

      let b = live.node[i] + flash * 0.7 + (live.cursorNode === i ? 0.55 : 0);
      if (status) b *= 0.55 + 0.45 * Math.sin(t * (n.status === 'coming-soon' ? 1.1 : 2)) ** 2;
      c.copy(BASE_COLORS[i]).multiplyScalar(b * glow);
      spheres.current.setColorAt(i, c);

      // Status nodes get a dashed ring instead (StatusRings); hide the solid one.
      o.quaternion.copy(q);
      o.scale.setScalar(status ? 1e-5 : r);
      o.updateMatrix();
      rings.current.setMatrixAt(i, o.matrix);
      c.copy(BASE_COLORS[i]).multiplyScalar(Math.min(b, 1.2) * 0.75 * glow);
      rings.current.setColorAt(i, c);
    }
    spheres.current.instanceMatrix.needsUpdate = true;
    rings.current.instanceMatrix.needsUpdate = true;
    if (spheres.current.instanceColor) spheres.current.instanceColor.needsUpdate = true;
    if (rings.current.instanceColor) rings.current.instanceColor.needsUpdate = true;
  });

  return (
    <>
      <instancedMesh ref={spheres} args={[undefined, undefined, N]} frustumCulled={false}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      <instancedMesh ref={rings} args={[undefined, undefined, N]} frustumCulled={false}>
        <ringGeometry args={[1.55, 1.66, 48]} />
        <meshBasicMaterial toneMapped={false} transparent opacity={0.7} side={DoubleSide} depthWrite={false} />
      </instancedMesh>
    </>
  );
}
