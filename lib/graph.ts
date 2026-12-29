import { CLUSTERS, NODES, type FilterId, type GrowStep, type NetworkNode } from '@/data/network';

/**
 * The network as a graph: node indexes, undirected edges and neighbour lists, built once from
 * data/network.ts. A hidden "visitor" node (index VISITOR) joins when someone sends the contact form.
 */

export const VISITOR_ID = 'visitor';

const visitorNode: NetworkNode = {
  id: VISITOR_ID,
  label: 'You',
  type: 'ghost',
  cluster: 'core',
  description: '',
  since: 2023,
  connections: ['praveen'],
};

/** Every node, with the visitor last. */
export const GRAPH_NODES: NetworkNode[] = [...NODES, visitorNode];
export const VISITOR = GRAPH_NODES.length - 1;
export const NODE_COUNT = NODES.length;

export const indexOf = new Map(GRAPH_NODES.map((n, i) => [n.id, i]));
export const nodeById = (id: string) => GRAPH_NODES[indexOf.get(id) ?? -1];

/** Undirected edges as [a, b] index pairs, de-duplicated. */
export const EDGES: [number, number][] = (() => {
  const seen = new Set<string>();
  const edges: [number, number][] = [];
  GRAPH_NODES.forEach((n, a) => {
    for (const id of n.connections) {
      const b = indexOf.get(id);
      if (b === undefined) {
        if (process.env.NODE_ENV !== 'production') console.warn(`[network] ${n.id} connects to unknown node "${id}"`);
        continue;
      }
      const key = a < b ? `${a}|${b}` : `${b}|${a}`;
      if (a === b || seen.has(key)) continue;
      seen.add(key);
      edges.push([a, b]);
    }
  });
  return edges;
})();

export const VISITOR_EDGE = EDGES.findIndex(([a, b]) => a === VISITOR || b === VISITOR);
/** Connections shown in the footer stats (the visitor's own link is not counted). */
export const EDGE_COUNT = EDGES.length - 1;

/** For each node: the edge indexes touching it. */
export const EDGES_OF: number[][] = GRAPH_NODES.map(() => []);
EDGES.forEach(([a, b], e) => {
  EDGES_OF[a].push(e);
  EDGES_OF[b].push(e);
});

export const neighbours = (i: number) => EDGES_OF[i].map((e) => (EDGES[e][0] === i ? EDGES[e][1] : EDGES[e][0]));
export const neighbourIds = (id: string) => neighbours(indexOf.get(id) ?? -1).map((i) => GRAPH_NODES[i].id);

/** Colour of a node, from its cluster. */
export const colorOf = (n: NetworkNode) => CLUSTERS[n.cluster].color;

/** Relative node size: projects are hubs (2–3× bigger), Praveen is the centre. */
export const sizeOf = (n: NetworkNode) => (n.type === 'core' ? 2.6 : n.type === 'project' ? 2.2 : n.type === 'experience' || n.type === 'venture' ? 1.6 : 1);

/** Does a node belong to a filter chip? */
export function inFilter(n: NetworkNode, filter: FilterId) {
  if (filter === 'all') return true;
  if (n.groups?.includes(filter)) return true;
  switch (filter) {
    case 'frontend':
    case 'backend':
    case 'ai':
      return n.cluster === filter;
    case 'projects':
      return n.type === 'project';
    case 'experience':
      return n.type === 'experience';
    case 'ventures':
      return n.type === 'venture';
  }
}

const ORDER: GrowStep[] = [2023, 2024, 2025, 2026, 'next'];
/** In Grow mode, is a node already part of the network at this step? */
export const grownBy = (n: NetworkNode, step: GrowStep) => ORDER.indexOf(n.since) <= ORDER.indexOf(step);

/** The skill nodes a project or job links to, and the projects/jobs a skill is used in. */
export const skillsOf = (id: string) => neighbourIds(id).map(nodeById).filter((n) => n.type === 'skill' || n.type === 'learning');
export const usedIn = (id: string) => neighbourIds(id).map(nodeById).filter((n) => n.type === 'project' || n.type === 'experience' || n.type === 'venture');

export const PROJECT_NODES = NODES.filter((n) => n.type === 'project');
export const EXPERIENCE_NODES = NODES.filter((n) => n.type === 'experience');
export const VENTURE_NODES = NODES.filter((n) => n.type === 'venture' || n.groups?.includes('ventures'));
export const getProject = (id: string) => PROJECT_NODES.find((p) => p.id === id);
