//@ts-check

/**
 * @param {number[]} arr
 * @returns {boolean | undefined}
 */
var isSquare = function (arr) {
  return arr.length ? arr.every((e) => Math.sqrt(e) % 1 === 0) : undefined;
}; // isSquare()

console.log(isSquare([1, 4, 9, 16]));
console.log(isSquare([3, 4, 7, 9]));
console.log(isSquare([]));
