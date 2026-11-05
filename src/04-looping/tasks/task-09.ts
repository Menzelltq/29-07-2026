/**
 * A university stores the final grades of students enrolled in the Backend Development course at array below.
 * Grade Categories
 * - A : 90–100
 * - B : 80–89
 * - C : 70–79
 * - D : below 70
 * 
 * Student Task Calculate:
 * - Number of A students
 * - Number of B students
 * - Number of C students
 * - Number of D students
 * - Highest score
 * - Lowest score
 * - Average score
 */

const students = [
    { name: "Alya", score: 88 },
    { name: "Budi", score: 71 },
    { name: "Citra", score: 95 },
    { name: "Dimas", score: 63 },
    { name: "Eka", score: 84 },
    { name: "Fajar", score: 79 },
    { name: "Gita", score: 92 },
    { name: "Hana", score: 67 }
];

let aCount: number = 0;
let bCount: number = 0;
let cCount: number = 0;
let dCount: number = 0;

for(let i = 0; i < students.length; i++) {
    const student = students[i];
    const score = student.score;
    let grade: string;
    if(score >= 90) {
        grade = 'A';
        aCount++;
    } else if(score >= 80) {
        grade = 'B';
        bCount++;
    } else if(score >= 70) {
        grade = 'C';
        cCount++;
    } else {
        grade = 'D';
        dCount++;
    }
}

const scores = students.map(student => student.score);
const highestScore = Math.max(...scores);
const lowestScore = Math.min(...scores);
const averageScore = scores.reduce((acc, curr) => acc + curr, 0) / scores.length;   

console.log(`Number of A students: ${aCount}`);
console.log(`Number of B students: ${bCount}`);
console.log(`Number of C students: ${cCount}`); 
console.log(`Number of D students: ${dCount}`);
console.log(`Highest score: ${highestScore}`);
console.log(`Lowest score: ${lowestScore}`);
console.log(`Average score: ${averageScore.toFixed(2)}`);