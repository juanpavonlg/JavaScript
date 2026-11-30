//@ts-check

/**
 * @param {number} n
 * @returns {string}
 */
function pattern(n) {
  const output = [];
  let str = Array.from({ length: n }, (_, i) => i + 1).join("");
  for (let i = 1; i <= n; i++) {
    output.push(str);
    str = str.slice((1 + Math.log10(i)) | 0);
  }
  return output.join("\n");
} // pattern()

console.log(pattern(4));
console.log(pattern(6));
console.log(pattern(12));
