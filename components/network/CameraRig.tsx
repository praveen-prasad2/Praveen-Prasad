'use client';

import { useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { Vector3, type PerspectiveCamera } from 'three';
import { GRAPH_NODES, inFilter, indexOf } from '@/lib/graph';
import { live } from '@/lib/engine';
import { network, useNetwork } from '@/lib/store';
import { CAMERA_DISTANCE, POSITIONS, scene3d } from './shared';

/** Width of the detail panel: an open node is framed in the space left of it. */
export const PANEL_WIDTH = 440;

/**
 * Moves the camera: GSAP fly-throughs into an opened node and back out, re-framing a filtered
 * cluster, a slow rotation of the whole network (faster when idle), a gentle cursor parallax, and a
 * view offset that keeps the network clear of the hero text and the detail panel.
 */
export default function CameraRig() {
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const size = useThree((s) => s.size);
  const rig = useMemo(() => ({ pos: new Vector3(0, 0, CAMERA_DISTANCE), look: new Vector3(), offset: 0, parallax: new Vector3() }), []);

  useEffect(() => {
    /** A node's position in world space (the network group rotates). */
    const world = (i: number) => {
      const v = new Vector3(POSITIONS[i * 3], POSITIONS[i * 3 + 1], POSITIONS[i * 3 + 2]);
      return scene3d.group ? v.applyMatrix4(scene3d.group.matrixWorld) : v;
    };

    const flyTo = (pos: Vector3, look: Vector3) => {
      const duration = network().reducedMotion ? 0 : 1.3;
      gsap.to(rig.pos, { x: pos.x, y: pos.y, z: pos.z, duration, ease: 'power3.inOut', overwrite: true });
      gsap.to(rig.look, { x: look.x, y: look.y, z: look.z, duration, ease: 'power3.inOut', overwrite: true });
    };

    /** Frame the whole network, or just the filtered cluster. */
    const frameFilter = () => {
      const { filter } = network();
      const dir = rig.pos.clone().sub(rig.look).normalize();
      if (filter === 'all') return flyTo(dir.multiplyScalar(CAMERA_DISTANCE), new Vector3());
      const members = GRAPH_NODES.map((n, i) => (inFilter(n, filter) && live.targets?.scale[i] ? i : -1)).filter((i) => i >= 0);
      if (!members.length) return;
      const points = members.map(world);
      const centre = points.reduce((a, p) => a.add(p), new Vector3()).divideScalar(points.length);
      const radius = Math.max(3, ...points.map((p) => p.distanceTo(centre)));
      const distance = radius / Math.tan((camera.fov * Math.PI) / 360) + 4;
      flyTo(centre.clone().add(dir.multiplyScalar(distance)), centre);
    };

    /** Fly into an opened node. */
    const frameNode = (id: string) => {
      const i = indexOf.get(id);
      if (i === undefined) return;
      const target = world(i);
      const dir = rig.pos.clone().sub(rig.look).normalize();
      flyTo(target.clone().add(dir.multiplyScalar(9)), target);
    };

    return useNetwork.subscribe((s, prev) => {
      if (s.selected && s.selected !== prev.selected) frameNode(s.selected);
      else if (!s.selected && prev.selected) frameFilter();
      else if (s.filter !== prev.filter) frameFilter();
      else if (s.mode !== prev.mode && s.mode === 'hero') {
        flyTo(new Vector3(0, 0, CAMERA_DISTANCE), new Vector3());
      }
    });
  }, [camera, rig]);

  useFrame((_, dt) => {
    const s = network();
    const g = scene3d.group;
    // Slow rotation; a little faster when idle; still when a node is open or motion is reduced.
    if (g && !s.reducedMotion && !s.selected) g.rotation.y += dt * (live.idle ? 0.07 : s.mode === 'explore' ? 0.018 : 0.03);

    // Gentle drift toward the cursor.
    if (!s.reducedMotion) {
      const k = 1 - Math.exp(-2.5 * dt);
      rig.parallax.x += (scene3d.pointer.x * 1.2 - rig.parallax.x) * k;
      rig.parallax.y += (scene3d.pointer.y * 0.8 - rig.parallax.y) * k;
    }
    camera.position.copy(rig.pos).add(rig.parallax);
    camera.lookAt(rig.look);

    // Hero: shift the network right of the text. Open node: centre it left of the panel.
    const wide = size.width >= 1024;
    const target = s.selected && wide ? PANEL_WIDTH / 2 : s.mode === 'hero' && wide ? -size.width * 0.2 : 0;
    rig.offset += (target - rig.offset) * (1 - Math.exp(-4 * dt));
    camera.setViewOffset(size.width, size.height, rig.offset, 0, size.width, size.height);
  }, -2);

  return null;
}
