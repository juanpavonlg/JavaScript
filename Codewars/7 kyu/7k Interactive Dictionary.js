//@ts-check

class Dictionary {
  /** @type {{ [key: string]: string}} */
  #dict;

  constructor() {
    this.#dict = {};
  } // constructor()

  /**
   * @param {string} key
   * @param {string} value
   */
  newEntry(key, value) {
    this.#dict[key] = value;
  } // newEntry()

  /**
   * @param {string} key
   * @returns {string}
   */
  look(key) {
    return this.#dict[key] ?? `Can't find entry for ${key}`;
  } // look()
} // Dictionary

const d = new Dictionary();
d.newEntry("Apple", "A fruit that grows on trees");
console.log(d.look("Apple"));
console.log(d.look("Banana"));
