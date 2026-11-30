//@ts-check

/**
 * @param {[string, string][]} array
 * @returns {{ [key: string]: string }[]}
 */
function colourAssociation(array) {
  return array.map(([k, v]) => ({ [k]: v }));
} // colourAssociation()

console.log(
  colourAssociation([
    ["white", "goodness"],
    ["blue", "tranquility"],
  ]),
);
console.log(
  colourAssociation([
    ["red", "energy"],
    ["yellow", "creativity"],
    ["brown", "friendly"],
    ["green", "growth"],
  ]),
);
