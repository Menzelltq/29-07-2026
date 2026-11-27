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

const scoredSubmissions = submissions.map((submission) => {
    const submittedAnswers = new Map(
        submission.answers.map(({ questionId, answer }) => [questionId, answer]),
    );
    const results = questions.map((question) => ({
        questionId: question.id,
        category: question.category,
        isCorrect: submittedAnswers.get(question.id) === question.correctAnswer,
    }));
    const correct = results.filter((result) => result.isCorrect).length;

    return {
        student: submission.student,
        correct,
        wrong: questions.length - correct,
        score: correct * 25,
        results,
    };
});
const studentResults = scoredSubmissions.map(({ student, correct, wrong, score }) => ({
    student,
    correct,
    wrong,
    score,
}));
const categoryAverages = [...new Set(questions.map((question) => question.category))]
    .map((category) => {
        const averageScore =
            scoredSubmissions.reduce((total, submission) => {
                const correctInCategory = submission.results.filter(
                    (result) =>
                        result.category === category && result.isCorrect,
                ).length;
                return total + correctInCategory * 25;
            }, 0) / scoredSubmissions.length;

        return { category, averageScore };
    });
const totalScore = scoredSubmissions.reduce(
    (total, submission) => total + submission.score,
    0,
);
const passedStudents = scoredSubmissions.filter(
    (submission) => submission.score >= 70,
).length;
const roundToTwo = (value: number) => Math.round(value * 100) / 100;
const examAnalytics = {
    totalStudents: scoredSubmissions.length,
    averageScore: roundToTwo(totalScore / scoredSubmissions.length),
    highestScore: Math.max(...scoredSubmissions.map((submission) => submission.score)),
    lowestScore: Math.min(...scoredSubmissions.map((submission) => submission.score)),
    passedStudents,
    failedStudents: scoredSubmissions.length - passedStudents,
    passRate: roundToTwo(
        (passedStudents / scoredSubmissions.length) * 100,
    ),
};

console.log("Student results:", studentResults);
console.log("Average score by category:", categoryAverages);
console.log("Final exam analytics:", examAnalytics);
