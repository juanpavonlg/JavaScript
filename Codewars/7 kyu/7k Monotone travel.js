//@ts-check

/**
 * @param {number[]} arr 
 * @returns {boolean}
 */
var isMonotone = function (arr) {
  return arr.slice(1).every((e, i) => e >= arr[i]);
}; // isMonotone()

console.log(isMonotone([1, 2, 3]));
console.log(isMonotone([1, 1, 2]));
console.log(isMonotone([1]));
console.log(isMonotone([3, 2, 1]));
console.log(isMonotone([3, 2, 2]));
