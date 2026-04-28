// Reverse array (descending → ascending) without using sort
function reverseArray(arr: number[]): number[] {
  const result: number[] = new Array(arr.length);
  for (let i = 0; i < arr.length; i++) {
    result[i] = arr[arr.length - 1 - i];
  }
  return result;
}

// Two-pointer merge of two ascending-sorted arrays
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

// Merge three arrays into one ascending-sorted array (no sort allowed)
export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[],
): number[] {
  const collection_2_asc = reverseArray(collection_2);
  const merged_1_2 = mergeTwoSorted(collection_1, collection_2_asc);
  return mergeTwoSorted(merged_1_2, collection_3);
}
