//@ts-check

/**
 * @param {{ [key: string]: number }[]} objs 
 * @param {string} name 
 * @returns {(number | undefined)[]}
 */
function pluck(objs, name) {
  return objs.map((e) => e[name]);
} // pluck()

console.log(pluck([{ a: 1 }, { a: 2 }], "a"));
console.log(pluck([{ a: 1, b: 3 }, { a: 2 }], "b"));
