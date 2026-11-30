//@ts-check

/**
 * @typedef {Object} Animal
 * @property {string} name
 * @property {number} numberOfLegs
 */

/**
 * @param {Animal[]} animals
 * @returns {Animal[]}
 */
function sortAnimal(animals) {
  return [...animals].sort(
    (a, b) => a.numberOfLegs - b.numberOfLegs || a.name.localeCompare(b.name),
  );
} // sortAnimal()

console.log(
  sortAnimal([
    { name: "Cat", numberOfLegs: 4 },
    { name: "Snake", numberOfLegs: 0 },
    { name: "Dog", numberOfLegs: 4 },
    { name: "Pig", numberOfLegs: 4 },
    { name: "Human", numberOfLegs: 2 },
    { name: "Bird", numberOfLegs: 2 },
  ]),
);
console.log(
  sortAnimal([
    { name: "Centipede", numberOfLegs: 100 },
    { name: "Snail", numberOfLegs: 0 },
    { name: "Lizard", numberOfLegs: 4 },
    { name: "Dog", numberOfLegs: 4 },
    { name: "Human", numberOfLegs: 2 },
    { name: "Bird", numberOfLegs: 2 },
  ]),
);
console.log(sortAnimal([]));
