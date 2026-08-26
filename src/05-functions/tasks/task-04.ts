/**
 * The homeroom teacher stores attendance information as follows.
 * The school wants to display an attendance report.
 * The report should include:
 * - Total Present
 * - Total Absent
 * - Names of absent students
 * The report is displayed directly on the console.
 * Student Tasks:
 * - Create a function named printAttendanceReport.
 * - The function receives the attendance array.
 * - Use looping and conditions.
 * - Display the report inside the function.
 * - The function should not return any value.
 */
const attendances = [
    { name: "Alya", present: true },
    { name: "Budi", present: false },
    { name: "Citra", present: true },
    { name: "Dimas", present: true },
    { name: "Eka", present: false }
];
type attendance = {
    name: string, present: boolean;
}
let presentcount: number =0;
let absentcount: number =0;
let absentstudent: string[] = [];

function printAttendanceReport(attendances:attendance[]){
    for(let i = 0; i < attendances.length; i++){
        const attendance = attendances[i];

        if(attendance.present){
            presentcount++
        } else {
            absentcount++
            absentstudent.push(attendance.name)
        }
    }
    console.log(`Present: ${presentcount}`);
    console.log(`Absent: ${absentcount}`);
    console.log(`Absent students: ${absentstudent.join(", ")}`);
}

console.log(printAttendanceReport(attendances))