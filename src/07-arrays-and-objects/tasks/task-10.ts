/**
 * An online exam has students and questions.
 * Tasks:
 * 1. Calculate each student's score (each correct answer get 25 points)
 * 2. Determine each student's correct answer, exp: [{student:"Andi", correct:0, wrong: 4}]
 * 3. Calculate the average score for each category.
 * 4. Generate final exam analytics
 * expeced result: {
        totalStudents: 3,
        averageScore: 66.67,
        highestScore: 100,
        lowestScore: 50,
        passedStudents: 1,
        failedStudents: 2,
        passRate: 33.33
    }
 */
const questions = [
    {
        id: 1,
        question: "What is TypeScript?",
        correctAnswer: "A",
        category: "TypeScript",
    },
    {
        id: 2,
        question: "Which method transforms an array?",
        correctAnswer: "B",
        category: "Array",
    },
    {
        id: 3,
        question: "Which method filters an array?",
        correctAnswer: "C",
        category: "Array",
    },
    {
        id: 4,
        question: "What does reduce() do?",
        correctAnswer: "D",
        category: "Array",
    },
];

const submissions = [
    {
        student: "Andi",
        answers: [
            { questionId: 1, answer: "A" },
            { questionId: 2, answer: "B" },
            { questionId: 3, answer: "C" },
            { questionId: 4, answer: "D" },
        ],
    },
    {
        student: "Budi",
        answers: [
            { questionId: 1, answer: "B" },
            { questionId: 2, answer: "B" },
            { questionId: 3, answer: "A" },
            { questionId: 4, answer: "D" },
        ],
    },
    {
        student: "Citra",
        answers: [
            { questionId: 1, answer: "A" },
            { questionId: 2, answer: "C" },
            { questionId: 3, answer: "C" },
            { questionId: 4, answer: "B" },
        ],
    },
];

const studentResults = submissions.map((submission) => {
    const correct = submission.answers.reduce((total, answer) => {
        const question = questions.find((item) => item.id === answer.questionId);
        return total + (question?.correctAnswer === answer.answer ? 1 : 0);
    }, 0);

    return {
        student: submission.student,
        correct,
        wrong: questions.length - correct,
        score: correct * 25,
    };
});

const categoryAverages = questions.reduce<Record<string, number>>((averages, question) => {
    const correctResponses = submissions.reduce(
        (total, submission) =>
            total +
            (submission.answers.some(
                (answer) =>
                    answer.questionId === question.id &&
                    answer.answer === question.correctAnswer
            )
                ? 1
                : 0),
        0
    );
    averages[question.category] =
        (averages[question.category] ?? 0) +
        (correctResponses * 25) / submissions.length;
    return averages;
}, {});

const scores = studentResults.map((result) => result.score);
const totalStudents = studentResults.length;
const passedStudents = studentResults.filter((result) => result.score >= 70).length;
const examAnalytics = {
    totalStudents,
    averageScore: Number(
        (scores.reduce((total, score) => total + score, 0) / totalStudents).toFixed(2)
    ),
    highestScore: Math.max(...scores),
    lowestScore: Math.min(...scores),
    passedStudents,
    failedStudents: totalStudents - passedStudents,
    passRate: Number(((passedStudents / totalStudents) * 100).toFixed(2)),
};

console.log("Student results:", studentResults);
console.log("Average score by category:", categoryAverages);
console.log("Exam analytics:", examAnalytics);
