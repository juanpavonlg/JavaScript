//@ts-check

/**
 * @param {string} sp
 * @returns {string}
 */
function gimmeTheLetters(sp) {
  const [start, end] = sp.split("-").map((e) => e.charCodeAt(0));
  return Array.from({ length: end - start + 1 }, (_, i) =>
    String.fromCharCode(start + i),
  ).join("");
} // gimmeTheLetters()

console.log(gimmeTheLetters("a-z"));
console.log(gimmeTheLetters("h-o"));
console.log(gimmeTheLetters("Q-Z"));
console.log(gimmeTheLetters("J-J"));
