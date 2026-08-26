/**
 * An online learning platform stores course completion information.
 * The academy director wants a dashboard containing:
 * Completion Statistics:
 * - Total enrollments
 * - Completed enrollments
 * - Incomplete enrollments
 * - Completion percentage
 * 
 * Academic Statistics:
 * - Highest score
 * - Lowest score
 * - Average score
 * - Students with passing scores (≥ 75)
 * 
 * Course Statistics:
 * - Number of students enrolled in each course
 * - Average score for each course
 * 
 * Learning Statistics:
 * - Total learning hours
 * - Average learning duration
 * 
 * Student Tasks:
 * You must design your own program architecture.
 * Requirements
 * Your solution must contain:
 * - At least 10 non-void functions
 * - At least 2 void functions
 * - No duplicated calculations
 * - Each function must have one responsibility
 * - Every printed value must come from another function
 * - Use meaningful function names and parameters
 * Reuse existing functions whenever possible
 */

const enrollments = [
    {
        student: "Alya",
        course: "TypeScript",
        completed: true,
        score: 91,
        duration: 38
    },
    {
        student: "Budi",
        course: "TypeScript",
        completed: false,
        score: 45,
        duration: 12
    },
    {
        student: "Citra",
        course: "Database",
        completed: true,
        score: 87,
        duration: 42
    },
    {
        student: "Dimas",
        course: "Backend",
        completed: true,
        score: 96,
        duration: 40
    },
    {
        student: "Eka",
        course: "Database",
        completed: false,
        score: 60,
        duration: 18
    },
    {
        student: "Fajar",
        course: "Backend",
        completed: true,
        score: 82,
        duration: 35
    },
    {
        student: "Gita",
        course: "TypeScript",
        completed: true,
        score: 88,
        duration: 36
    },
    {
        student: "Hana",
        course: "Backend",
        completed: false,
        score: 70,
        duration: 20
    }
];

type Enrollment = {
    student: string;
    course: string;
    completed: boolean;
    score: number;
    duration: number;
}

type CourseStat = {
    studentCount: number;
    averageScore: number;
}

type CourseGroup = {
    [key: string]: CourseStat;
}

function totalEnrollments(data: Enrollment[]): number {
    return data.length;
}

function completedEnrollments(data: Enrollment[]): number {
    return data.filter(item => item.completed).length;
}

function incompleteEnrollments(data: Enrollment[]): number {
    return totalEnrollments(data) - completedEnrollments(data);
}

function completionPercentage(data: Enrollment[]): number {
    if (totalEnrollments(data) === 0) return 0;
    return (completedEnrollments(data) / totalEnrollments(data)) * 100;
}

function highestScore(data: Enrollment[]): number {
    const scores = data.map(item => item.score);
    return Math.max(...scores);
}

function lowestScore(data: Enrollment[]): number {
    const scores = data.map(item => item.score);
    return Math.min(...scores);
}

function totalScores(data: Enrollment[]): number {
    return data.reduce((acc, curr) => acc + curr.score, 0);
}

function averageScore(data: Enrollment[]): number {
    if (totalEnrollments(data) === 0) return 0;
    return totalScores(data) / totalEnrollments(data);
}

function passingStudentsCount(data: Enrollment[]): number {
    return data.filter(item => item.score >= 75).length;
}

function filterByCourse(data: Enrollment[], courseName: string): Enrollment[] {
    return data.filter(item => item.course === courseName);
}

function courseStatistics(data: Enrollment[]): CourseGroup {
    const courses = ["TypeScript", "Database", "Backend"];
    const result: CourseGroup = {};
    
    for (let i = 0; i < courses.length; i++) {
        const courseData = filterByCourse(data, courses[i]);
        result[courses[i]] = {
            studentCount: totalEnrollments(courseData),
            averageScore: averageScore(courseData)
        };
    }
    return result;
}

function totalLearningHours(data: Enrollment[]): number {
    return data.reduce((acc, curr) => acc + curr.duration, 0);
}

function averageLearningDuration(data: Enrollment[]): number {
    if (totalEnrollments(data) === 0) return 0;
    return totalLearningHours(data) / totalEnrollments(data);
}

function printCourseStats(data: Enrollment[]): void {
    const courseStats = courseStatistics(data);
    const courses = Object.keys(courseStats);
    
    for (let i = 0; i < courses.length; i++) {
        const name = courses[i];
        console.log(`- ${name}: ${courseStats[name].studentCount} Students (Avg Score: ${courseStats[name].averageScore.toFixed(1)})`);
    }
}

function printAcademyDashboard(data: Enrollment[]): void {
    
    console.log("       ACADEMY LEARNING DASHBOARD        ");
    
    
    console.log("");
    console.log(`Total Enrollments          : ${totalEnrollments(data)}`);
    console.log(`Completed Enrollments      : ${completedEnrollments(data)}`);
    console.log(`Incomplete Enrollments     : ${incompleteEnrollments(data)}`);
    console.log(`Completion Percentage      : ${completionPercentage(data).toFixed(1)}%`);
    
    console.log("");
    console.log(`Highest Score              : ${highestScore(data)}`);
    console.log(`Lowest Score               : ${lowestScore(data)}`);
    console.log(`Average Score              : ${averageScore(data).toFixed(1)}`);
    console.log(`Students with Passing Score: ${passingStudentsCount(data)}`);
    
    console.log("");
    printCourseStats(data);
    
    console.log("");
    console.log(`Total Learning Hours       : ${totalLearningHours(data)} hours`);
    console.log(`Average Learning Duration  : ${averageLearningDuration(data).toFixed(1)} hours`);
}

printAcademyDashboard(enrollments);

