String.prototype.ipv4Address = function () {
  return /^((\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.?\b){4}$/.test(this);
}; // ipv4Address()

console.log("127.0.0.1".ipv4Address());
console.log("0.0.0.0".ipv4Address());
console.log("255.255.255.255".ipv4Address());
console.log("10.20.30.40".ipv4Address());
console.log("".ipv4Address());
console.log("10.256.30.40".ipv4Address());
console.log("10.20.030.40".ipv4Address());
console.log("127.0.1".ipv4Address());
console.log("127.0.0.0.1".ipv4Address());
console.log("..255.255".ipv4Address());
console.log("127.0.0.1\n".ipv4Address());
console.log("\n127.0.0.1".ipv4Address());
console.log(" 127.0.0.1".ipv4Address());
console.log("127.0.0.1 ".ipv4Address());
console.log(" 127.0.0.1 ".ipv4Address());
console.log("127.0.0.1.".ipv4Address());
console.log(".127.0.0.1".ipv4Address());
console.log("127..0.1".ipv4Address());
