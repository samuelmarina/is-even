"use strict";

const isEven = require("./index.js");

const tests = [
  [0, true],
  [1, false],
  [2, true],
  [42, true],
  [375000, true],
  [-2, true],
  [-1, false],
  ["0", true],
  ["1", false],
  ["42", true],
  [" 42 ", true],
  ["zero", true],
  ["one", false],
  ["ZERO", true],
  ["One", false],
  ["Two", true],
  ["twenty-one", false],
  ["twenty-two", true],
  ["twenty one", false],
  ["twenty two", true],
  ["TWENTY-ONE", false],
  ["one hundred", true],
  ["one hundred one", false],
  ["One Hundred", true],
  ["three hundred seventy-five thousand", true],
  ["three hundred seventy-four thousand nine hundred ninety-nine", false],
  ["even", true],
  ["EVEN", true],
  [" Even ", true],
  ["eVen", true],
  [null, false],
  [undefined, false],
  [NaN, false],
  ["", true],
  ["  ", true],
  ["foo", false],
  ["1.5", false],
  [1.5, false],
  ["123abc", false],
  ["one million", true],
  ["one million one", false],
  ["ninety nine", false],
  ["one thousand", true],
  [9007199254740990, true],
  [9007199254740991, false],
  [BigInt(2), true],
  [BigInt(3), false],
];

let passed = 0;
let failed = 0;

for (const [input, expected] of tests) {
  const got = isEven(input);
  if (got === expected) {
    passed++;
  } else {
    failed++;
    console.log("FAIL:", JSON.stringify(input), "-> expected", expected, "got", got);
  }
}

console.log("");
console.log(passed + " passed, " + failed + " failed");
process.exit(failed > 0 ? 1 : 0);
