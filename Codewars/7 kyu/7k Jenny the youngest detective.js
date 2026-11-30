//@ts-check

/**
 * @param {number[]} nums
 * @param {string} str
 * @returns {string}
 */
function missingWord(nums, str) {
  str = str.replace(/ /g, "");
  const word = [];
  for (const num of nums.sort((a, b) => a - b)) {
    if (num >= str.length) {
      return "No mission today";
    }
    word.push(str[num]);
  }
  return word.join("").toLowerCase();
} // missingWord()

console.log(missingWord([5, 0, 3], "I Love You"));
console.log(missingWord([7, 10, 1], "see you later"));
