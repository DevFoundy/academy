/*
 * Step recorders for the Algorithms Lab. Each algorithm returns an array of
 * frames { array, compare: [i, j], swap: bool, sorted: Set-like array, note }
 * plus counts, so the UI can step forwards and backwards. Pure module.
 */
export function recordSort(name, input) {
  const a = input.slice();
  const frames = [];
  let comparisons = 0;
  let writes = 0;
  const sortedIdx = new Set();
  const snap = (compare = [], note = "", swap = false) => frames.push({ array: a.slice(), compare, swap, sorted: [...sortedIdx], note, comparisons, writes });

  const less = (i, j) => {
    comparisons++;
    snap([i, j], `Compare ${a[i]} and ${a[j]}`);
    return a[i] < a[j];
  };
  const swap = (i, j) => {
    [a[i], a[j]] = [a[j], a[i]];
    writes += 2;
    snap([i, j], `Swap ${a[j]} and ${a[i]}`, true);
  };

  if (name === "bubble") {
    for (let end = a.length - 1; end > 0; end--) {
      let swapped = false;
      for (let i = 0; i < end; i++) if (less(i + 1, i)) (swap(i, i + 1), (swapped = true));
      sortedIdx.add(end);
      if (!swapped) {
        for (let k = 0; k < end; k++) sortedIdx.add(k);
        snap([], "No swaps in a full pass — the list is sorted");
        break;
      }
    }
  } else if (name === "insertion") {
    sortedIdx.add(0);
    for (let i = 1; i < a.length; i++) {
      let j = i;
      while (j > 0 && less(j, j - 1)) {
        swap(j, j - 1);
        j--;
      }
      for (let k = 0; k <= i; k++) sortedIdx.add(k);
      snap([], `First ${i + 1} items are in order`);
    }
  } else if (name === "merge") {
    const merge = (lo, mid, hi) => {
      const left = a.slice(lo, mid);
      const right = a.slice(mid, hi);
      let i = 0;
      let j = 0;
      let k = lo;
      while (i < left.length && j < right.length) {
        comparisons++;
        snap([lo + i, mid + j], `Compare ${left[i]} and ${right[j]}`);
        a[k++] = left[i] <= right[j] ? left[i++] : right[j++];
        writes++;
      }
      while (i < left.length) (a[k++] = left[i++]), writes++;
      while (j < right.length) (a[k++] = right[j++]), writes++;
      snap([], `Merged positions ${lo}–${hi - 1}`, true);
    };
    const sort = (lo, hi) => {
      if (hi - lo < 2) return;
      const mid = (lo + hi) >> 1;
      sort(lo, mid);
      sort(mid, hi);
      merge(lo, mid, hi);
    };
    sort(0, a.length);
  } else if (name === "quick") {
    const part = (lo, hi) => {
      const pivot = hi;
      let i = lo;
      snap([pivot], `Pivot ${a[pivot]}`);
      for (let j = lo; j < hi; j++) if (less(j, pivot)) (i !== j && swap(i, j), i++);
      if (i !== hi) swap(i, hi);
      sortedIdx.add(i);
      return i;
    };
    const sort = (lo, hi) => {
      if (lo > hi) return;
      if (lo === hi) return sortedIdx.add(lo);
      const p = part(lo, hi);
      sort(lo, p - 1);
      sort(p + 1, hi);
    };
    sort(0, a.length - 1);
  }
  for (let k = 0; k < a.length; k++) sortedIdx.add(k);
  snap([], "Sorted");
  return { frames, comparisons, writes, result: a };
}

/** Linear vs binary search frames over a sorted array. */
export function recordSearch(kind, array, target) {
  const frames = [];
  let checks = 0;
  if (kind === "linear") {
    for (let i = 0; i < array.length; i++) {
      checks++;
      const found = array[i] === target;
      frames.push({ lo: 0, hi: array.length - 1, mid: i, checks, note: found ? `Found ${target} at index ${i}` : `${array[i]} ≠ ${target}`, found });
      if (found) return { frames, checks, index: i };
    }
    return { frames, checks, index: -1 };
  }
  let lo = 0;
  let hi = array.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    checks++;
    const found = array[mid] === target;
    frames.push({ lo, hi, mid, checks, found, note: found ? `Found ${target} at index ${mid}` : array[mid] < target ? `${array[mid]} < ${target}: discard the left half` : `${array[mid]} > ${target}: discard the right half` });
    if (found) return { frames, checks, index: mid };
    if (array[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  frames.push({ lo, hi, mid: -1, checks, found: false, note: `${target} is not in the list` });
  return { frames, checks, index: -1 };
}
