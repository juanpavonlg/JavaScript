//@ts-check
const crypto = require("crypto");

/**
 * @param {string} str 
 * @returns {string}
 */
function passHash(str) {
  return crypto.hash("md5", str);
} // passHash()

console.log(passHash("password"));
console.log(passHash("abc123"));
