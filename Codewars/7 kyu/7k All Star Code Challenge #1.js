//@ts-check

/**
 * @param {NBAplayer} playerOne
 * @param {NBAplayer} playerTwo
 * @returns {number}
 */
function sumPPG(playerOne, playerTwo) {
  return playerOne.ppg + playerTwo.ppg;
} // sumPPG()

/**
 * @param {string} name
 * @param {string} team
 * @param {number} ppg
 */
function NBAplayer(name, team, ppg) {
  this.name = name;
  this.team = team;
  this.ppg = ppg;
} // NBAplayer()

var iverson = new NBAplayer("Iverson", "76ers", 11.2);
var jordan = new NBAplayer("Jordan", "bulls", 20.2);
console.log(sumPPG(iverson, jordan));
