// All Paths From Source to Target
function allPaths(
  graph: number[][],
): number[][] {
  const paths: number[][] = [];
  const path: number[] = [0];
  const dfs = (node: number): void => {
    if (node === graph.length - 1) {
      paths.push([...path]);
      return;
    }
    for (const nxt of graph[node]) {
      path.push(nxt);
      dfs(nxt);
      path.pop();
    }
  };
  dfs(0);
  return paths;
}

export {};
