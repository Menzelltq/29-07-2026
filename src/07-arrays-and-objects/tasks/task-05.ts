/**
 * You are developing a simple exam analytics system.
 * Tasks: 
 * 1. Calculate student score (each correct answer get 20 points)
 * 2. Get students that pass (> 70)
 * 3. Find student who reach highest score 
 * 4. Calculate class's average score
 */

const students = [
    {
        id: 1,
        name: "Andi",
        answers: ["A", "B", "C", "A", "B"],
    },
    {
        id: 2,
        name: "Budi",
        answers: ["A", "C", "C", "A", "D"],
    },
    {
        id: 3,
        name: "Citra",
        answers: ["B", "B", "C", "A", "B"],
    },
];

const correctAnswers = ["A", "B", "C", "A", "B"];

const studentScores = students.map((student) => ({
    id: student.id,
    name: student.name,
    score: student.answers.reduce(
        (score, answer, index) =>
            score + (answer === correctAnswers[index] ? 20 : 0),
        0,
    ),
}));
const passingStudents = studentScores.filter((student) => student.score > 70);
const highestScoringStudent = studentScores.reduce((highest, student) =>
    student.score > highest.score ? student : highest,
);
const averageScore =
    studentScores.reduce((total, student) => total + student.score, 0) /
    studentScores.length;

console.log("Student scores:", studentScores);
console.log("Passing students:", passingStudents);
console.log("Highest-scoring student:", highestScoringStudent);
console.log("Class average:", averageScore);