//@ts-check

/**
 * @param {[number, number][]} data
 * @returns {number}
 */
function processData(data) {
  return data.reduce((a, [b, c]) => a * (b - c), 1);
} // processData()

console.log(
  processData([
    [2, 5],
    [3, 4],
    [8, 7],
  ]),
);
