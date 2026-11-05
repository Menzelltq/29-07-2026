/**
 * The homeroom teacher receives attendance data for one class at following array.
 * 
 * Using a loop:
 * - Count present students.
 * - Count absent students.
 * - Display the names of absent students.
 * - Calculate the attendance percentage.
 */

const attendances = [
  { name: "Alya", present: true },
  { name: "Budi", present: true },
  { name: "Citra", present: false },
  { name: "Dimas", present: true },
  { name: "Eka", present: false },
  { name: "Fajar", present: true },
  { name: "Gita", present: true },
  { name: "Hana", present: false }
];
let presentCount: number = 0;
let absentCount: number = 0;
let absentStudents: string[] = [];
for(let i = 0; i < attendances.length; i++) {
    const attendance = attendances[i];
    if(attendance.present) {
        presentCount++;
    } else {
        absentCount++;
        absentStudents.push(attendance.name);
    }
}
console.log(`Number of present students: ${presentCount}`);
console.log(`Number of absent students: ${absentCount}`);
console.log(`Names of absent students: ${absentStudents.join(', ')}`);
console.log(`Attendance percentage: ${((presentCount / attendances.length) * 100).toFixed(2)}%`);