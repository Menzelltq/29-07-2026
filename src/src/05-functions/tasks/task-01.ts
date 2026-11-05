/**
 * A teacher wants to calculate students' final grades automatically. Instead of writing the same formula multiple times, the teacher asks the developer to create a reusable function.
 * The final grade is calculated using the following formula:
 * - Assignment: 30%
 * - Midterm Exam: 30%
 * - Final Exam: 40%
 * 
 * Three students have the following scores:
 * | Student | Assignment | Midterm | Final |
 * | ------- | ---------: | ------: | ----: |
 * | Alya    |         85 |      80 |    92 |
 * | Budi    |         78 |      75 |    81 |
 * | Citra   |         90 |      88 |    95 |
 * 
 * The function should return the calculated final grade.
 * Student Tasks:
 * 1. Create a function named calculateFinalGrade.
 * 2. The function must receive:
 *  - assignment score
 *  - midterm score
 *  - final exam score
 * 3. Return the final grade.
 * 4. Call the function for each student.
 * 5. Display every student's final grade.

<<<<<<< HEAD
// TODO: Return a greeting string: "Hello, {name}! Welcome to {course}."
function welcomeMessage(name: string, course: string = "TypeScript"): string {
  return `Hello, ${name}! Welcome to ${course}`;
}

// TODO: Return the maximum value in the array (do NOT use Math.max)
function findMax(numbers: number[]): number {
  if (numbers.length === 0) return 0; 

  return numbers.reduce((total, n) => (n > total ? n : total)); 
}
// TODO: Return a new array with each number doubled (use .map)
function doubleAll(numbers: number[]): number[] {
  return numbers.map((num: number) => num * 2); 
}

// TODO: Return only numbers greater than threshold (use .filter)
function filterAbove(numbers: number[], threshold: number): number[] {
  return numbers.filter((num: number) => num>threshold); // replace with your code
}

// TODO: Implement using an arrow function assigned to a const
const square = (n: number): number => {
  return n*n; // replace with your code
};

// --- Tests (do not modify) ---
console.log(welcomeMessage("Alice")); // expected: "Hello, Alice! Welcome to TypeScript."
console.log(welcomeMessage("Bob", "JavaScript")); // expected: "Hello, Bob! Welcome to JavaScript."
console.log("findMax([3, 9, 1, 7]):", findMax([3, 9, 1, 7])); // expected: 9
console.log("doubleAll([1, 2, 3]):", doubleAll([1, 2, 3])); // expected: [2, 4, 6]
console.log("filterAbove([1, 5, 3, 8, 2], 4):", filterAbove([1, 5, 3, 8, 2], 4)); // expected: [5, 8]
console.log("square(6):", square(6)); // expected: 36
=======
 */
>>>>>>> 88671abe0a80a81625f0b808aaf8ec5ef42b04dc
