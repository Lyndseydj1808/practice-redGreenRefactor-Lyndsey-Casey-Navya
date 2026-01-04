const {countVowels} = require('../count-vowels/countVowels.js');

describe("countVowels", () => {
    test("should return the number of vowels in a string", () => {
        const result = countVowels("hello");
        expect(result).toBe(2);
    })
    test("should return error if input is not string", () => {
        const result = countVowels(2);
        expect(result).toBe("Error. Input is not a string.");
    })
})

