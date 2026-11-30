//@ts-check

/**
 * @param {number[]} arr
 * @returns {number[][]}
 */
function group(arr) {
  const map = new Map();
  arr.forEach((n) => {
    if (map.has(n)) {
      map.set(n, map.get(n) + 1);
    } else {
      map.set(n, 1);
    }
  });
  /** @type {number[][]} */
  const ans = [];
  map.forEach((v, k) => {
    ans.push(Array(v).fill(k));
  });
  return ans;
} // group()

console.log(group([3, 2, 6, 2, 1, 3]));
