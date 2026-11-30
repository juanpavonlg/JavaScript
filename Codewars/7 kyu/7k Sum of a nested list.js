//@ts-check

/** @typedef {Array<number | NestedArray>} NestedArray */

/**
 * @param {NestedArray} arr
 * @returns {number}
 */
const sumNested = (arr) => {
  return arr.reduce((a, e) => a + (Array.isArray(e) ? sumNested(e) : e), 0);
}; // sumNested()

console.log(sumNested([1, [2, [3, [4]]]]));
console.log(sumNested([1, [1], [[1]], [[[1]]]]));
