const str = "listen";
const str2 = "silent";

const areAnagrams = (s1, s2) => {
    const clean = (str) => str.replace(/\s/g, '').toLowerCase().split('').sort().join('');
    return clean(s1) === clean(s2);
};

console.log(areAnagrams(str, str2) ? 'YES' : 'NO');