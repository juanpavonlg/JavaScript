//@ts-check

/**
 * @param {number} ppg
 * @param {number} mpg
 * @returns {number}
 */
function pointsPer48(ppg, mpg) {
  return +((48 * ppg) / mpg).toFixed(1) || 0;
} // pointsPer48()

console.log(pointsPer48(12, 20));
console.log(pointsPer48(10, 10));
console.log(pointsPer48(5, 17));
console.log(pointsPer48(0, 0));
