'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Color, Object3D, type InstancedMesh } from 'three';
import { EDGES } from '@/lib/graph';
import { MAX_SIGNALS, TRAIL, active } from '@/lib/signals';
import { POSITIONS, colorFor } from './shared';

const COUNT = MAX_SIGNALS * TRAIL;
/** How far behind the head each trail dot sits, in edge progress. */
const GAP = 0.04;

/** Every signal and its short trail as one instanced mesh (one draw call). */
export default function Signals({ glow }: { glow: number }) {
  const mesh = useRef<InstancedMesh>(null!);
  const tmp = useMemo(() => ({ o: new Object3D(), c: new Color() }), []);

  useLayoutEffect(() => {
    for (let i = 0; i < COUNT; i++) mesh.current.setColorAt(i, tmp.c.set('#ffffff'));
    mesh.current.count = 0;
  }, [tmp]);

  useFrame(() => {
    const { o, c } = tmp;
    let k = 0;
    for (const s of active) {
      const [a, b] = EDGES[s.edge];
      const from = s.dir === 1 ? a : b;
      const to = s.dir === 1 ? b : a;
      for (let j = 0; j < TRAIL; j++) {
        const t = Math.max(0, s.t - j * GAP);
        o.position.set(
          POSITIONS[from * 3] + (POSITIONS[to * 3] - POSITIONS[from * 3]) * t,
          POSITIONS[from * 3 + 1] + (POSITIONS[to * 3 + 1] - POSITIONS[from * 3 + 1]) * t,
          POSITIONS[from * 3 + 2] + (POSITIONS[to * 3 + 2] - POSITIONS[from * 3 + 2]) * t
        );
        o.scale.setScalar(0.075 * (1 - j * 0.2));
        o.updateMatrix();
        mesh.current.setMatrixAt(k, o.matrix);
        c.copy(colorFor(s.color)).multiplyScalar((j === 0 ? 3 : 2.2 - j * 0.45) * glow);
        mesh.current.setColorAt(k, c);
        k++;
      }
    }
    mesh.current.count = k;
    mesh.current.instanceMatrix.needsUpdate = true;
    if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, COUNT]} frustumCulled={false}>
      <sphereGeometry args={[1, 10, 8]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}
