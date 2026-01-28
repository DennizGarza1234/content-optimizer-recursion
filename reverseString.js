/**
 * Reverses a string using recursion
 * @param {string} str
 * @returns {string}
 */
function reverseString(str) {
  if (str.length <= 1) {
    return str;
  }

  return reverseString(str.slice(1)) + str[0];
}

module.exports = reverseString;
