//@ts-check

class Converter {
  /**
   * @param {string} hex
   * @returns {string}
   */
  static toAscii(hex) {
    return hex.replace(/../g, (e) => String.fromCharCode(parseInt(e, 16)));
  } // toAscii()

  /**
   * @param {string} ascii
   * @returns {string}
   */
  static toHex(ascii) {
    return ascii.replace(/./g, (e) =>
      e.charCodeAt(0).toString(16).padStart(2, "0"),
    );
  } // toHex()
} // Converter

console.log(Converter.toHex("Look mom, no hands"));
console.log(Converter.toAscii("4c6f6f6b206d6f6d2c206e6f2068616e6473"));
