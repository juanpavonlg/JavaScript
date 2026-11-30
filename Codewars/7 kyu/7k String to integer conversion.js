//@ts-check

/**
 * @param {string} str
 * @returns {number}
 */
function myParseInt(str) {
  return /^\s*\d+\s*$/.test(str) ? +str : NaN;
} // myParseInt()

console.log(myParseInt("1"));
console.log(myParseInt("  1 "));
console.log(myParseInt("08"));
console.log(myParseInt("5 friends"));
console.log(myParseInt("16.5"));
