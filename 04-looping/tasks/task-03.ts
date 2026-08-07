/**
 * A lecturer wants to summarize examination results for 20 students.
 * The examination scores are stored in the following array:
 * ---------------------------------------
 * const scores = [
 * 82, 75, 91, 64, 88, 73, 95, 80, 69, 77, 84, 92, 58, 79, 86, 71, 90, 67, 83, 76
 * ]    
 * ---------------------------------------
 * 
 * Business Rules
 * - Passing score is 75.
 * - Count how many students passed.
 * - Count how many students failed.
 * - Calculate the total score.
 * - Calculate the average score.
 * 
 * Tasks: 
 * 1. Iterate through every score using a loop.
 * 2. Use conditional statements to determine pass/fail.
 * 3. Calculate:
 * - Total score
 * - Average score
 * - Number of passing students
 * - Number of failing students
 */
const scores = [
  82, 75, 91, 64, 88, 73, 95, 80, 69, 77,
  84, 92, 58, 79, 86, 71, 90, 67, 83, 76
];

for(let i = 0; i < scores.length; i++) {
  const score = scores[i];
  let status: string;
  if(score >= 75) {
    status = 'Passed';
  } else {
    status = 'Failed';
  }
  console.log(`Student ${i + 1}: Score = ${score}, Status = ${status}`);
}

const totalScore = scores.reduce((acc, curr) => acc + curr, 0);
const averageScore = totalScore / scores.length;
const passingCount = scores.filter(score => score >= 75).length;
const failingCount = scores.filter(score => score < 75).length;

console.log(`Total Score: ${totalScore}`);
console.log(`Average Score: ${averageScore.toFixed(2)}`);
console.log(`Number of Passing Students: ${passingCount}`);
console.log(`Number of Failing Students: ${failingCount}`);