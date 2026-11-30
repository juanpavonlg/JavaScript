//@ts-check

/**
 * @param {string} character 
 * @returns {boolean}
 */
function isItLetter(character) {
  return /[a-z]/i.test(character);
} // isItLetter()

console.log(isItLetter("a"));
console.log(isItLetter("1"));
