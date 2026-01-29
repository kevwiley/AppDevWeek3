const fs = require("fs");
const path = require("path");

function calcsum(filepath) {
    const filenums = fs.readFileSync(filepath, "utf8");

    if (filenums.trim() === "") { //return 0 if file empty
        return 0;
    }

    //splits file into seperate lines, filter removes empty lines, and map coverts line to nums
    const numbers = filenums.split(/\r?\n/).filter(line => line.trim() !== "").map(line => Number(line.trim()));

    if (numbers.some(isNaN)) { //checks if any of the values in number aren't numbers
        throw new Error("File contain non-number");
    }

    return numbers.reduce((acc, num) => acc + num, 0); //gets the sum of all numbers
}

function minandmax(filepath) {
    const filenums = fs.readFileSync(filepath, "utf8");

    if (filenums.trim() === "") { //return null if file empty
        return null;
    }

    //clean up numbers in file
    const numbers = filenums.split(/\r?\n/).filter(line => line.trim() !== "").map(line => Number(line.trim()));

    if (numbers.some(isNaN)) { //makes sure there are no non-numbers
        throw new Error("File contain non-number");
    }

    return {Highest: Math.max(...numbers), Lowest: Math.min(...numbers)}; //returns object with a highest and lowest value
}

function findaverage(filepath) {
    const filenums = fs.readFileSync(filepath, "utf8");

    if (filenums.trim() === "") { //return 0 if file same as other empty
        return null;
    }
    //cleans up numbers
    const numbers = filenums.split(/\r?\n/).filter(line => line.trim() !== "").map(line => Number(line.trim()));

    if (numbers.some(isNaN)) { //checks for non-numbers
        throw new Error("File contain non-number");
    }

    const sum = numbers.reduce((acc, num) => acc + num, 0); //gets sum
    return sum / numbers.length; //finds average

}

module.exports = {
    calcsum,
    minandmax,
    findaverage
}


//Output used node src/numberProcessor.js
const filepath = path.join(__dirname, "../data/sample-numbers.txt");

const totalamount = calcsum(filepath);
const mnmax = minandmax(filepath);
const ave = findaverage(filepath);

console.log(totalamount);
console.log(mnmax);
console.log(ave);




