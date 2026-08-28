"use strict";
const number = [10, 20, 30];
const result = number.findIndex((n) => n === 99);
console.log(result);
const numbers = [10, 20, 30];
numbers[1] = 99;
console.log(numbers);
//          ^^^^^^^ the whole array, not numbers[1]
