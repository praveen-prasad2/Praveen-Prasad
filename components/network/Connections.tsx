'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { BufferAttribute } from 'three';
import { EDGES, VISITOR, VISITOR_EDGE } from '@/lib/graph';
import { live } from '@/lib/engine';
import { BASE_COLORS, POSITIONS } from './shared';

const E = EDGES.length;

/**
 * All connections as one set of line segments (one draw call). Each vertex carries its node's colour
 * and an alpha, so connections fade, brighten and draw in without any extra objects.
 */
export default function Connections({ glow }: { glow: number }) {
  const position = useRef<BufferAttribute>(null!);
  const color = useRef<BufferAttribute>(null!);
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(E * 6);
    EDGES.forEach(([a, b], e) => {
      for (let c = 0; c < 3; c++) {
        positions[e * 6 + c] = POSITIONS[a * 3 + c];
        positions[e * 6 + 3 + c] = POSITIONS[b * 3 + c];
      }
    });
    return { positions, colors: new Float32Array(E * 8) };
  }, []);

  useFrame(() => {
    // The visitor's connection grows from Praveen out to the new node.
    const [va, vb] = EDGES[VISITOR_EDGE];
    const vEnd = va === VISITOR ? 0 : 3;
    const other = va === VISITOR ? vb : va;
    for (let c = 0; c < 3; c++) {
      const from = POSITIONS[other * 3 + c];
      positions[VISITOR_EDGE * 6 + vEnd + c] = from + (POSITIONS[VISITOR * 3 + c] - from) * live.visitorDraw;
    }
    position.current.needsUpdate = true;

    for (let e = 0; e < E; e++) {
      const alpha = live.edge[e];
      const boost = (0.55 + alpha * 0.9) * glow;
      const [a, b] = EDGES[e];
      const ca = BASE_COLORS[a];
      const cb = BASE_COLORS[b];
      colors.set([ca.r * boost, ca.g * boost, ca.b * boost, alpha, cb.r * boost, cb.g * boost, cb.b * boost, alpha], e * 8);
    }
    color.current.needsUpdate = true;
  });

  return (
    <lineSegments frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute ref={position} attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute ref={color} attach="attributes-color" args={[colors, 4]} />
      </bufferGeometry>
      <lineBasicMaterial vertexColors transparent depthWrite={false} toneMapped={false} />
    </lineSegments>
  );
}
