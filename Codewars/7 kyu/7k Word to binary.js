//@ts-check

/**
 * @param {string} str
 * @returns {string[]}
 */
function wordToBin(str) {
  return [...str].map((e) => e.charCodeAt(0).toString(2).padStart(8, "0"));
} // wordToBin()

console.log(wordToBin("man"));
