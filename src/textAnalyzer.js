const fs = require("fs");
const path = require("path");

function wordcounter(filepath) {
    const filetext = fs.readFileSync(filepath, "utf8");

    if (filetext.trim() === "") { //handles edge case of empty file
        return 0;
    }

    const cleaned_filewords = filetext.trim().split(/\s+/); //cleans up file words and removes whitespace
    return cleaned_filewords.length;

}

function longestword(filepath) {
    const filetext = fs.readFileSync(filepath, "utf8");

     if (filetext.trim() === "") { //handles edge case of empty file same way as previous function
        return null;
    }

    const cleaned_filewords = filetext.trim().split(/\s+/); //remove whitespace
    let current_longest ="";

    for (const word of cleaned_filewords) {
        const cleaned_word = word.replace(/[^\w]/g, ""); //removes any punctuation
        if (cleaned_word.length > current_longest.length) {
            current_longest = cleaned_word;
        }

    }
    return current_longest;
}

function linecount(filepath){
    const filetext = fs.readFileSync(filepath, "utf8");

     if (filetext.trim() === "") { //handles edge case of empty file same way as previous function
        return 0;
    }

    const all_lines = filetext.split(/\r?\n/); //splits up using newlines
    return all_lines.length;
}

module.exports = {
    wordcounter,
    longestword,
    linecount
};


//Output used node src/textAnalyzer.js
const filepath = path.join(__dirname, "../data/quotes.txt") 

const count = wordcounter(filepath);
const longest = longestword(filepath);
const linestotal = linecount(filepath);

console.log(count);
console.log(longest);
console.log(linestotal);
