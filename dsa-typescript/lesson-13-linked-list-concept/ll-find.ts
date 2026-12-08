// Linked List Explained with Animation: Nodes, Pointers and Traversal (TypeScript)
class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val = 0, next: ListNode | null = null) { this.val = val; this.next = next; }
}

function indexOfValue(
  head: ListNode | null, value: number,
): number {
  let cur = head;
  let i = 0;
  while (cur) {
    if (cur.val === value) {
      return i;
    }
    cur = cur.next;
    i++;
  }
  return -1;
}

export {};
