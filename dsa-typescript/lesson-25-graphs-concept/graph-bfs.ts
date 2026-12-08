// Graphs Explained with Animation: BFS Step by Step (TypeScript)
function bfs(
  graph: number[][], start: number,
): number[] {
  const seen = new Set<number>([start]);
  const queue: number[] = [start];
  const order: number[] = [];
  while (queue.length) {
    const node = queue.shift()!;
    order.push(node);
    for (const next of graph[node]) {
      if (!seen.has(next)) {
        seen.add(next);
        queue.push(next);
      }
    }
  }
  return order;
}

export {};
