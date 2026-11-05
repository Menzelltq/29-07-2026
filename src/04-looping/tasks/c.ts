const numbers = [2, 3, 4];

const result = numbers.reduce((acc, curr) => acc * curr, 1);

console.log(result);

const scores = [90, 80, 70];

const total = scores.reduce((acc, curr) => acc + curr, 0);

console.log(total);