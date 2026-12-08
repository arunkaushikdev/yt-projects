// Sorting Explained with Animation: Bubble Sort Step by Step (TypeScript)
function bubbleSort(nums: number[]): number[] {
  const a = [...nums];
  for (let end = a.length - 1; end > 0; end--) {
    let swapped = false;
    for (let j = 0; j < end; j++) {
      const bigger = a[j] > a[j + 1];
      if (bigger) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return a;
}

export {};
