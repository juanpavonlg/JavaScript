//@ts-check

/**
 * @param {string} zoo
 * @returns {string[]}
 */
var whoEatsWho = function (zoo) {
  /** @type {{ [key: string]: string[] }} */
  const eats = {
    antelope: ["grass"],
    "big-fish": ["little-fish"],
    bug: ["leaves"],
    bear: ["big-fish", "bug", "chicken", "cow", "leaves", "sheep"],
    chicken: ["bug"],
    cow: ["grass"],
    fox: ["chicken", "sheep"],
    giraffe: ["leaves"],
    lion: ["antelope", "cow"],
    panda: ["leaves"],
    sheep: ["grass"],
  };
  const ans = [zoo];
  const words = zoo.split(",");
  for (let i = 0; i < words.length; i++) {
    if (words[i] in eats && eats[words[i]].includes(words[i - 1])) {
      const eaten = words.splice(i - 1, 1)[0];
      ans.push(`${words[i - 1]} eats ${eaten}`);
      i = -1;
    } else if (words[i] in eats && eats[words[i]].includes(words[i + 1])) {
      const eaten = words.splice(i + 1, 1)[0];
      ans.push(`${words[i]} eats ${eaten}`);
      i = -1;
    }
  }
  return [...ans, words.join()];
}; // whoEatsWho()

console.log(whoEatsWho("fox,bug,chicken,grass,sheep"));
console.log(
  whoEatsWho(
    "sheep,lion,lion,big-fish,sheep,sheep,bear,chicken,lion,leaves,fox,leaves,sheep",
  ),
);
