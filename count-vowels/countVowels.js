// function countVowels(string) {
//     return null;
// }

function countVowels(string) {
    const vowels = "aeiouAEIOU";
    let count = 0;
    if (typeof string !== "string") {
        return "Error. Input is not a string.";
    }

        for (let char of string) {
        if (vowels.includes(char)) {
            count ++;
        }
    }
    return count;
}

module.exports = {countVowels};