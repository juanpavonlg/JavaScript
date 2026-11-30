//@ts-check

/**
 * @typedef {Object} SecretHolder
 * @property {() => number} getSecret
 * @property {(value: number) => void} setSecret
 */

/**
 * @param {number} secret
 * @returns {SecretHolder}
 */
function createSecretHolder(secret) {
  return {
    getSecret() {
      return secret;
    }, // getSecret()
    setSecret(value) {
      secret = value;
    }, // setSecret()
  };
} // createSecretHolder()

const obj = createSecretHolder(5);
console.log(obj.getSecret());
obj.setSecret(2);
console.log(obj.getSecret());
