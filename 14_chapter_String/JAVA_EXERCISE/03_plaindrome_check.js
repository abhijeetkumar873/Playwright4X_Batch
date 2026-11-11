//const input = require('node:fs').readFileSync(0, 'utf8').trim();

const input = "madam".trim();
const reversed = [...input].reverse().join('');

console.log(input === reversed ? 'YES' : 'NO');

// using for loop
function isPalindrome(str) {
  let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return str === reversed;
}

console.log(isPalindrome(input) ? 'YES' : 'NO');

// using for loop with two pointers
function isPalindromeTwoPointers(str) {
  let left = 0;
  let right = str.length - 1;
  while (left < right) {
    if (str[left] !== str[right]) {
      return false;
    }
    left++;
    right--;
  }
  return true;
}

console.log(isPalindromeTwoPointers(input) ? 'YES' : 'NO');
