//@ts-check

/**
 * @param {string} inp 
 * @returns {string}
 */
function toAcronym(inp) {
  return inp.split(" ").map((e) => e[0].toUpperCase()).join("");
} // toAcronym()

console.log(toAcronym("Code wars"));
