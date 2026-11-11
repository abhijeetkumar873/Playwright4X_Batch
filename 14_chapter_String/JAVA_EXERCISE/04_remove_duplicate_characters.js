const inputString = "programming";
const removeDuplicateCharacters = (str) => {
    let result = '';
    for (let i = 0; i < str.length; i++) {
        if (result.indexOf(str[i]) === -1) {
            result += str[i];
        }
    }
    return result;
};
console.log(removeDuplicateCharacters(inputString));

// using Set
const removeDuplicateCharactersSet = (str) => {
    return [...new Set(str)].join('');
};
console.log(removeDuplicateCharactersSet(inputString));

// using filter
const removeDuplicateCharactersFilter = (str) => {
    return str.split('').filter((char, index, self) => self.indexOf(char) === index).join('');
};
console.log(removeDuplicateCharactersFilter(inputString));

// using reduce
const removeDuplicateCharactersReduce = (str) => {
    return str.split('').reduce((acc, char) => {
        return acc.indexOf(char) === -1 ? acc + char : acc;
    }, '');
};
console.log(removeDuplicateCharactersReduce(inputString));