const path = require("path");
const {
    calcsum,
    minandmax,
    findaverage

} = require("../src/numberProcessor");

const filepath = path.join(__dirname, "../data/sample-numbers.txt");

describe("Number Function Tests", () => {

    test("Calculates Sum", () => {
        const sum = calcsum(filepath);
        expect(sum).toBeDefined(); //makes sure there is a result returned
        expect(typeof sum).toBe("number");//checks that a number is returned
    })

    test("Find Min and Max", () => {
        const minmax = minandmax(filepath);
        expect(minmax).toBeDefined(); //makes sure a result is returned
        expect(typeof minmax).toBe("object"); //makes sure an object is returned
        expect(minmax).toHaveProperty("Highest");
        expect(minmax).toHaveProperty("Lowest");
    });

    test("Calculate Average", () => {
        const avg = findaverage(filepath);
        expect(avg).toBeDefined();//makes sure result is returned
        expect(typeof avg).toBe("number") //checks that a number is what is returned
    });
});