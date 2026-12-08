// Binary Tree Explained with Animation: Inorder Traversal (TypeScript)
class TreeNode {
  val: number;
  left: TreeNode | null = null;
  right: TreeNode | null = null;
  constructor(val = 0) { this.val = val; }
}

function inorder(root: TreeNode | null): number[] {
  const out: number[] = [];
  const walk = (node: TreeNode | null): void => {
    if (!node) return;
    walk(node.left);
    out.push(node.val);
    walk(node.right);
  };
  walk(root);
  return out;
}

export {};
