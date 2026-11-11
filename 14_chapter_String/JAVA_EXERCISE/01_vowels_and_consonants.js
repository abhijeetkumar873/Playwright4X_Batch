const str = "Hello World";

let vowels = 0;
let consonants = 0;
for (let i = 0; i < str.length; i++) {
    const ch = str[i].toLowerCase();
    if (ch >= 'a' && ch <= 'z') {
        if ("aeiou".includes(ch)) {
            vowels++;
        } else {
            consonants++;
        }
    }
}
console.log(`Vowels: ${vowels} Consonants: ${consonants}`);

// using regex
const countVowelsAndConsonants = (str) => {
    const vowelsCount = (str.match(/[aeiou]/gi) || []).length;
    const consonantsCount = (str.match(/[bcdfghjklmnpqrstvwxyz]/gi) || []).length;
    return { vowels: vowelsCount, consonants: consonantsCount };
};

console.log(countVowelsAndConsonants(str));

// using for...of loop
const countVowelsAndConsonantsForOf = (str) => {
    let vowelsCount = 0;    
    let consonantsCount = 0;
    for (const ch of str.toLowerCase()) {
        if (ch >= 'a' && ch <= 'z') {
            if ("aeiou".includes(ch)) {
                vowelsCount++;
            } else {
                consonantsCount++;
            }
        }
    }
    return { vowels: vowelsCount, consonants: consonantsCount };
};  

console.log(countVowelsAndConsonantsForOf(str));

// using reduce
const countVowelsAndConsonantsReduce = (str) => {
    return [...str.toLowerCase()].reduce((acc, ch) => {
        if (ch >= 'a' && ch <= 'z') {
            if ("aeiou".includes(ch)) {
                acc.vowels++;
            } else {
                acc.consonants++;
            }
        }
        return acc;
    }, { vowels: 0, consonants: 0 });
};

console.log(countVowelsAndConsonantsReduce(str));