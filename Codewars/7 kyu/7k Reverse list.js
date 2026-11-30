//@ts-check

/**
 * @param {number[]} arr 
 * @returns {number[]}
 */
function reverseList(arr) {
  let [l, r] = [0, arr.length - 1];
  while (l < r) {
    [arr[l], arr[r]] = [arr[r], arr[l]];
    l++;
    r--;
  }
  return arr;
} // reverseList()

console.log(reverseList([]));
console.log(reverseList([1, 2, 3]));
