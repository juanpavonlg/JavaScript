//@ts-check

/**
 * @param {number} first 
 * @param {number} n 
 * @param {number} c 
 * @returns {number}
 */
function nthterm(first, n, c) {
  return first + n * c;
} // nthterm()

console.log(nthterm(1, 2, 3));
console.log(nthterm(2, 2, 2));
console.log(nthterm(-50, 10, 20));
