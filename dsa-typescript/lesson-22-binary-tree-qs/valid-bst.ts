// Validate Binary Search Tree
class TreeNode {
  val: number;
  left: TreeNode | null = null;
  right: TreeNode | null = null;
  constructor(val = 0) { this.val = val; }
}

function isValidBST(
  root: TreeNode | null,
): boolean {
  const check = (
    node: TreeNode | null,
    low: number, high: number,
  ): boolean => {
    if (!node) return true;
    if (!(low < node.val && node.val < high)) {
      return false;
    }
    const ok =
      check(node.left, low, node.val) &&
      check(node.right, node.val, high);
    return ok;
  };
  return check(root, -Infinity, Infinity);
}

export {};
