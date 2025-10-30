let testScoresMatch = [111, 55, 303, 324, 400];

let sum = 0;
testScoresMatch.forEach((score) => {
    sum = sum + score
});

console.log(sum);
console.log(sum/testScoresMatch.length);