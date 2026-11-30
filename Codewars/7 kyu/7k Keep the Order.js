//@ts-check

/**
 * @param {number[]} ary
 * @param {number} val
 * @returns {number}
 */
function keepOrder(ary, val) {
  const index = ary.findIndex((e) => e >= val);
  return index < 0 ? ary.length : index;
} // keepOrder()

console.log(keepOrder([1, 2, 3, 4, 7], 5));
console.log(keepOrder([1, 2, 3, 4, 7], 0));
console.log(keepOrder([1, 1, 2, 2, 2], 2));
