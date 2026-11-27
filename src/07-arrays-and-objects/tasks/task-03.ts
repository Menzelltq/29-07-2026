/**
 * A school has attendance data below.
 * Tasks:
 * 1. Get all student's names who are present
 * expected array: ["Andi","Citra"]
 * 2. Get all students who are present
 * expected array: ["Budi"]
 * 3. Get students who are late
 * expected array: ["Deni"]
 * 4. Generate array that contains {name, status}
 */

const students = [
    { id: 1, name: "Andi" },
    { id: 2, name: "Budi" },
    { id: 3, name: "Citra" },
    { id: 4, name: "Deni" },
];

const attendance = [
    { studentId: 1, status: "present" },
    { studentId: 2, status: "absent" },
    { studentId: 3, status: "present" },
    { studentId: 4, status: "late" },
];

const attendanceWithNames = attendance.map((record) => {
    const student = students.find((item) => item.id === record.studentId);
    if (!student) {
        throw new Error(`No student found for ID ${record.studentId}`);
    }

    return { name: student.name, status: record.status };
});

const presentNames = attendanceWithNames
    .filter((record) => record.status === "present")
    .map((record) => record.name);
const absentNames = attendanceWithNames
    .filter((record) => record.status === "absent")
    .map((record) => record.name);
const lateNames = attendanceWithNames
    .filter((record) => record.status === "late")
    .map((record) => record.name);

console.log("Present students:", presentNames);
console.log("Absent students (task 2 expected result):", absentNames);
console.log("Late students:", lateNames);
console.log("Attendance by student:", attendanceWithNames);