//@ts-check

/**
 * @param {string[]} arr
 * @returns {string}
 */
function landPerimeter(arr) {
  const [M, N] = [arr.length, arr[0].length];
  const dirs = [
    [-1, 0],
    [0, 1],
    [1, 0],
    [0, -1],
  ];
  let permiter = 0;
  for (let row = 0; row < M; row++) {
    for (let col = 0; col < N; col++) {
      if (arr[row][col] === "X") {
        permiter += 4;
        for (const [dr, dc] of dirs) {
          const [r, c] = [row + dr, col + dc];
          if (r >= 0 && c >= 0 && r < M && c < N && arr[r][c] === "X") {
            permiter--;
          }
        }
      }
    }
  }
  return `Total land perimeter: ${permiter}`;
} // landPerimeter()

console.log(landPerimeter(["XOOXO", "XOOXO", "OOOXO", "XXOXO", "OXOOO"]));
console.log(landPerimeter(["XOOO", "XOXO", "XOXO", "OOXX", "OOOO"]));
console.log(
  landPerimeter([
    "XOOOXOO",
    "OXOOOOO",
    "XOXOXOO",
    "OXOXXOO",
    "OOOOOXX",
    "OOOXOXX",
    "XXXXOXO",
  ]),
);
