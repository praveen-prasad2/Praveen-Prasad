'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Line } from '@react-three/drei';
import type { Group } from 'three';
import { GRAPH_NODES, colorOf, sizeOf } from '@/lib/graph';
import { live } from '@/lib/engine';
import { NODE_RADIUS, POSITIONS } from './shared';

/** Dashed, slowly turning rings for nodes that are not finished yet: RAG (learning), Orbit and the AI Engineer ghost. */
const STATUS = GRAPH_NODES.map((n, i) => ({ n, i })).filter(({ n }) => n.status);

function circle(segments = 64) {
  return Array.from({ length: segments + 1 }, (_, k) => {
    const a = (k / segments) * Math.PI * 2;
    return [Math.cos(a), Math.sin(a), 0] as [number, number, number];
  });
}

export default function StatusRings({ glow }: { glow: number }) {
  const points = useMemo(() => circle(), []);
  const groups = useRef<(Group | null)[]>([]);

  useFrame((_, dt) => {
    STATUS.forEach(({ n, i }, k) => {
      const g = groups.current[k];
      if (!g) return;
      g.scale.setScalar(Math.max(live.scale[i], 1e-5) * NODE_RADIUS * sizeOf(n) * 1.9);
      g.rotation.z += dt * 0.35;
    });
  });

  return (
    <>
      {STATUS.map(({ n, i }, k) => (
        <Billboard key={n.id} position={[POSITIONS[i * 3], POSITIONS[i * 3 + 1], POSITIONS[i * 3 + 2]]}>
          <group ref={(g) => void (groups.current[k] = g)}>
            <Line points={points} color={colorOf(n)} lineWidth={1.4} dashed dashSize={0.32} gapSize={0.22} transparent opacity={0.9 * Math.min(glow, 1)} toneMapped={false} />
          </group>
        </Billboard>
      ))}
    </>
  );
}
