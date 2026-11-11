const input = "Java";

function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString(input));


// using for loop
function reverseStringForLoop(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

console.log(reverseStringForLoop(input));