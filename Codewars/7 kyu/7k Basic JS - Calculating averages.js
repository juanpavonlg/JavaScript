//@ts-check

var Calculator = {
  average: function () {
    const arr = [...arguments];
    return arr.length ? arr.reduce((a, e) => a + e) / arr.length : 0;
  }, // average()
}; // Calculator

console.log(Calculator.average(3, 4, 5));
console.log(Calculator.average());
