//@ts-check

/**
 * @param {(number | string)[][]} arrays
 * @returns {(number | string)[][]}
 */
function filterHomogenous(arrays) {
  return arrays.filter(
    (e) => e.length && e.every((x) => typeof x === typeof e[0]),
  );
} // filterHomogenous()

console.log(filterHomogenous([[1, 5, 4], ["a", 3, 5], ["b"], [], ["1", 2, 3]]));
