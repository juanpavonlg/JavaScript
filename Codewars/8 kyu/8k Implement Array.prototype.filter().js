Array.prototype.filter = function (func) {
  const ans = [];
  this.forEach((e) => {
    if (func(e)) {
      ans.push(e);
    }
  });
  return ans;
} // filter()

console.log([1, 2, 3, 4, 5].filter(num => num > 3));
