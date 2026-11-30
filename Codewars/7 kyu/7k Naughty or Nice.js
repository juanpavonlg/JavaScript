//@ts-check

/**
 * @typedef {Object} Person
 * @property {string} name
 * @property {boolean} wasNice
 */

/**
 * @param {Person[]} people
 * @returns {string[]}
 */
function getNiceNames(people) {
  return people.filter((e) => e.wasNice).map((e) => e.name);
} // getNiceNames()

/**
 * @param {Person[]} people
 * @returns {string[]}
 */
function getNaughtyNames(people) {
  return people.filter((e) => !e.wasNice).map((e) => e.name);
} // getNaughtyNames()

console.log(
  getNiceNames([
    { name: "Warrior reading this kata", wasNice: true },
    { name: "xDranik", wasNice: false },
    { name: "Santa", wasNice: true },
  ]),
);
console.log(
  getNaughtyNames([
    { name: "Warrior reading this kata", wasNice: true },
    { name: "xDranik", wasNice: false },
    { name: "Santa", wasNice: true },
  ]),
);
