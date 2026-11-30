//@ts-check

/**
 * @param {number} amount
 * @returns {number[]}
 */
function giveChange(amount) {
  return [100, 50, 20, 10, 5, 1]
    .map((e) => {
      const n = (amount / e) | 0;
      amount %= e;
      return n;
    })
    .reverse();
} // giveChange()

console.log(giveChange(365));
console.log(giveChange(217));
