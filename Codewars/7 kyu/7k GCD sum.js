//@ts-check

/**
 * @param {number} s 
 * @param {number} g
 * @returns {[number, number] | number} 
 */
function solve(s, g) {
  for (let n = g; n <= s / 2; n++) {
    const m = s - n;
    if (gcd(n, m) === g) {
      return [n, m];
    }
  }
  return -1;
  return s % g ? -1 : [g, s - g];
} // solve()

/**
 * @param {number} a 
 * @param {number} b 
 * @returns {number}
 */
function gcd(a, b) {
  return b ? gcd(b, a % b) : a;
} // gcd()

console.log(solve(12, 4));
console.log(solve(12, 5));
console.log(solve(10, 2));
console.log(solve(6, 3));
