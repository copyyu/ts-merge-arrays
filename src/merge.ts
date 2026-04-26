/**
 * Returns a reversed copy of an array without using Array.prototype.sort.
 * Used to convert a descending-sorted array into an ascending-sorted array
 * without mutating the original input.
 *
 * @param arr - The array to copy and reverse
 * @returns A new array with elements in reversed order
 */
function reverseArray(arr: number[]): number[] {
  const result: number[] = new Array(arr.length);
  for (let i = 0; i < arr.length; i++) {
    result[i] = arr[arr.length - 1 - i];
  }
  return result;
}

/**
 * Merges two ascending-sorted arrays into a single ascending-sorted array.
 * This is the classic two-pointer merge step from merge-sort.
 *
 * @param a - First ascending-sorted array
 * @param b - Second ascending-sorted array
 * @returns A merged, ascending-sorted array
 */
function mergeTwoSorted(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;

  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      result.push(a[i]);
      i++;
    } else {
      result.push(b[j]);
      j++;
    }
  }

  // Append remaining elements
  while (i < a.length) {
    result.push(a[i]);
    i++;
  }
  while (j < b.length) {
    result.push(b[j]);
    j++;
  }

  return result;
}

/**
 * Merges three integer arrays into a single ascending-sorted array.
 *
 * **Constraints:**
 * - `collection_1` is sorted ascending (min → max), values ≥ 0
 * - `collection_2` is sorted **descending** (max → min), values ≥ 0
 * - `collection_3` is sorted ascending (min → max), values ≥ 0
 * - No built-in sort function is used.
 *
 * **Algorithm:**
 * 1. Reverse `collection_2` so it becomes ascending (O(n) — not sorting).
 * 2. Merge the three ascending arrays pairwise using the classic two-pointer technique (O(n)).
 *
 * Overall time complexity: **O(n)** where n = total number of elements.
 *
 * @param collection_1 - Ascending-sorted array of non-negative integers
 * @param collection_2 - Descending-sorted array of non-negative integers
 * @param collection_3 - Ascending-sorted array of non-negative integers
 * @returns A single ascending-sorted array containing all elements
 */
export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[],
): number[] {
  // Step 1: Reverse collection_2 so it becomes ascending
  const collection_2_asc = reverseArray(collection_2);

  // Step 2: Merge all three ascending arrays pairwise using two-pointer merges
  const merged_1_2 = mergeTwoSorted(collection_1, collection_2_asc);
  const result = mergeTwoSorted(merged_1_2, collection_3);

  return result;
}
