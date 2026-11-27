export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const merged: number[] = [];

  let i = 0;
  let j = 0;
  let k = collection_3.length - 1;

  while (i < collection_1.length || j < collection_2.length || k >= 0) {
    const val1 = collection_1[i] ?? Infinity;
    const val2 = collection_2[j] ?? Infinity;
    const val3 = collection_3[k] ?? Infinity;

    if (val1 <= val2 && val1 <= val3) {
      merged.push(val1);
      i++;
    } else if (val2 <= val1 && val2 <= val3) {
      merged.push(val2);
      j++;
    } else {
      merged.push(val3);
      k--;
    }
  }

  return merged;
}