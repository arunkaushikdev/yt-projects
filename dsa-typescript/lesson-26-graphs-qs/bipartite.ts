// Is Graph Bipartite?
function isBipartite(graph: number[][]): boolean {
  const color = new Map<number, number>();
  for (let s = 0; s < graph.length; s++) {
    if (color.has(s)) continue;
    color.set(s, 0);
    const queue: number[] = [s];
    while (queue.length) {
      const node = queue.shift()!;
      for (const nxt of graph[node]) {
        const c = color.get(node)!;
        if (!color.has(nxt)) {
          color.set(nxt, 1 - c);
          queue.push(nxt);
        } else if (color.get(nxt) === c) {
          return false;
        }
      }
    }
  }
  return true;
}

export {};
