const num = 74;

const tens = (num - (num % 10)) / 10;
const ones = num % 10;

console.log(tens);
console.log(ones);

