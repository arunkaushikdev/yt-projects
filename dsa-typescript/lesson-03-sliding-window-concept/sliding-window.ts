// Sliding Window in TypeScript Explained with Animation
function maxSum(arr: number[], k: number): number {
  let sum = 0;
  for (let i = 0; i < k; i++) {
    sum += arr[i];
  }
  let best = sum;
  for (let i = k; i < arr.length; i++) {
    sum += arr[i] - arr[i - k];
    if (sum > best) {
      best = sum;
    }
  }
  return best;
}

export {};
