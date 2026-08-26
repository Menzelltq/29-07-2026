/**
 * A university stores enrollment information at following array
 * The university needs a report containing:
 * - Total students
 * - Active students
 * - Inactive students
 * - Software Engineering students
 * - Networking students
 * - Multimedia students
 * 
 * Complete following functions!
 */

const students = [
    {
        name: "Alya",
        major: "Software Engineering",
        active: true
    },
    {
        name: "Budi",
        major: "Networking",
        active: false
    },
    {
        name: "Citra",
        major: "Software Engineering",
        active: true
    },
    {
        name: "Dimas",
        major: "Multimedia",
        active: true
    },
    {
        name: "Eka",
        major: "Networking",
        active: false
    }
];

type student = {
    name: string;
    major: string;
    active: boolean;
};

function totalStudents(students: student[]){
  const totalStudent = students.length
  return totalStudent
}
function countActiveStudents(students: student[]) {
    let activeStudent: number = 0;

    for (let i = 0; i < students.length; i++) {
        if (students[i].active) {
            activeStudent++;
        }
    }

    return activeStudent;
}


function countInactiveStudents(students: student[]) {
    let inactiveStudent: number = 0;

    for (let i = 0; i < students.length; i++) {
        if (!students[i].active) {
            inactiveStudent++;
        }
    }

    return inactiveStudent;
}


function countStudentsByMajor(students: student[], major: string) {
    return students.filter(student => student.major === major).length;
}


function printEnrollmentReport() {
  console.log(`total Students: ${totalStudents}`)
    console.log(`Active students: ${countActiveStudents(students)}`);
    console.log(`Inactive students: ${countInactiveStudents(students)}`);
    console.log(`Software Engineering: ${countStudentsByMajor(students, "Software Engineering")}`);
    console.log(`Networking: ${countStudentsByMajor(students, "Networking")}`);
    console.log(`Multimedia: ${countStudentsByMajor(students, "Multimedia")}`);
}


printEnrollmentReport();