'use client';

import { create } from 'zustand';
import type { FilterId, GrowStep } from '@/data/network';

/** How the network is drawn on this device. Decided once on the client (lib/device.ts). */
export type Renderer = '3d' | '3d-lite' | '2d';
export type View = 'network' | 'classic';
/** Hero: the network sits behind the intro. Explore: full screen and interactive. */
export type Mode = 'hero' | 'explore';

type State = {
  view: View;
  mode: Mode;
  renderer: Renderer | null;
  reducedMotion: boolean;
  /** The 3D/2D scene has drawn its first frame. */
  ready: boolean;
  filter: FilterId;
  hovered: string | null;
  /** The node under keyboard focus in Explore mode. */
  focused: string | null;
  selected: string | null;
  /** Grow mode: null shows the full network; a step replays it up to that year. */
  grow: GrowStep | null;
  /** Node ids the AI answer is using right now: they light up. */
  thinking: string[];
  /** Set when someone sends the contact form: their node joins the network. */
  visitor: string | null;
  chatOpen: boolean;
  sound: boolean;
  /** The network canvas is on screen (it pauses while covered by content). */
  stageVisible: boolean;
};

type Actions = {
  set: (patch: Partial<State>) => void;
  select: (id: string | null) => void;
  setFilter: (filter: FilterId) => void;
  setView: (view: View) => void;
};

export const useNetwork = create<State & Actions>((set) => ({
  view: 'network',
  mode: 'hero',
  renderer: null,
  reducedMotion: false,
  ready: false,
  filter: 'all',
  hovered: null,
  focused: null,
  selected: null,
  grow: null,
  thinking: [],
  visitor: null,
  chatOpen: false,
  sound: false,
  stageVisible: true,
  set: (patch) => set(patch),
  // Opening a node always enters Explore mode.
  select: (id) => set(id ? { selected: id, focused: id, mode: 'explore' } : { selected: null }),
  setFilter: (filter) => set({ filter, selected: null }),
  // Switching views remounts the canvas, so it is not "ready" again until its first frame.
  setView: (view) => set((s) => (s.view === view ? s : { view, mode: 'hero', selected: null, hovered: null, ready: false })),
}));

/** Read the store outside React (render loops). */
export const network = () => useNetwork.getState();
