// Sum of Left Leaves
class TreeNode {
  val: number;
  left: TreeNode | null = null;
  right: TreeNode | null = null;
  constructor(val = 0) { this.val = val; }
}

function sumLeftLeaves(
  root: TreeNode | null,
): number {
  const go = (
    node: TreeNode | null, isLeft: boolean,
  ): number => {
    if (!node) return 0;
    let total: number;
    if (!node.left && !node.right) {
      total = isLeft ? node.val : 0;
    } else {
      total = go(node.left, true)
        + go(node.right, false);
    }
    return total;
  };
  return go(root, false);
}

export {};
