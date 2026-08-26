/**
 * An LMS stores assignment submission data at following array.
 * Business Rules
 * - Passing score = 75
 * - Students who do not submit receive 0
 * - Submitted assignments below 75 require revision.
 * 
 * The principal requests a report showing:
 * - Total students
 * - Submitted assignments
 * - Missing assignments
 * - Passed students
 * - Students requiring revision
 * - Average score
 * - Highest score
 * - Lowest score
 * 
 * Student Tasks
 * 1. Design your own functions.
 * At minimum, your solution must contain:
 * - 7 non-void functions
 * - 1 void function to display the report.
 * 
 */
const submissions = [
    {
        student: "Alya",
        submitted: true,
        score: 90
    },
    {
        student: "Budi",
        submitted: false,
        score: 0
    },
    {
        student: "Citra",
        submitted: true,
        score: 84
    },
    {
        student: "Dimas",
        submitted: true,
        score: 72
    },
    {
        student: "Eka",
        submitted: false,
        score: 0
    },
    {
        student: "Fajar",
        submitted: true,
        score: 96
    }
];

type StudentType = {
    student: string;
    submitted: boolean;
    score: number;
};

function getTotalStudents(data: StudentType[]): number {
    return data.length;
}

function getSubmittedCount(data: StudentType[]): number {
    return data.filter(item => item.submitted).length;
}

function getMissingCount(data: StudentType[]): number {
    return data.filter(item => !item.submitted).length;
}

function getPassedCount(data: StudentType[]): number {
    return data.filter(item => item.submitted && item.score >= 75).length;
}

function getRevisionCount(data: StudentType[]): number {
    return data.filter(item => item.submitted && item.score < 75).length;
}

function getAverageScore(data: StudentType[]): number {
    const totalScore = data.reduce((acc, curr) => acc + curr.score, 0);
    return totalScore / data.length;
}

function getHighestScore(data: StudentType[]): number {
    const scores = data.map(item => item.score);
    return Math.max(...scores);
}

function getLowestScore(data: StudentType[]): number {
    const scores = data.map(item => item.score);
    return Math.min(...scores);
}

function displayReport(data: StudentType[]): void {
    console.log("=== PRINCIPAL REPORT: LMS SUBMISSIONS ===");
    console.log(`Total students        : ${getTotalStudents(data)}`);
    console.log(`Submitted assignments : ${getSubmittedCount(data)}`);
    console.log(`Missing assignments   : ${getMissingCount(data)}`);
    console.log(`Passed students       : ${getPassedCount(data)}`);
    console.log(`Requiring revision    : ${getRevisionCount(data)}`);
    console.log(`Average score         : ${getAverageScore(data).toFixed(2)}`);
    console.log(`Highest score         : ${getHighestScore(data)}`);
    console.log(`Lowest score          : ${getLowestScore(data)}`);
    console.log("=========================================");
}

displayReport(submissions);
