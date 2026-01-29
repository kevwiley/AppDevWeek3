const path = require("path");
const {
    wordcounter,
    longestword,
    linecount
} = require("../src/textAnalyzer");

const filepath = path.join(__dirname, "../data/quotes.txt"); //program will work with sample-text.txt as well

describe("Text Function Tests", () => {

    test("Counts total words", () => {
        const result = wordcounter(filepath);
        expect(result).toBeDefined(); //checks that a result is returned
        expect(typeof result).toBe("number");//makes result count is a number
    });

    test("Find Longest Word", () => {
        const longestlengthword = longestword(filepath);
        expect(longestlengthword).toBeDefined();//makes sure a result is returned
        expect(typeof longestlengthword).toBe("string"); //makes sure result is a string
    });

    test("Count file lines", () => {
        const totallinecount = linecount(filepath);
        expect(totallinecount).toBeDefined(); //makes sure there is a result returned
        expect(typeof totallinecount).toBe("number");//makes sure count is a number
    });
});