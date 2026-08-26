/**
 * A hospital stores patient information in the following array.
 * The hospital director requests a daily report containing:
 * - Total patients
 * - Total admitted patients
 * - Total discharged patients
 * - Number of patients in each department
 * - Highest hospital bill
 * - Lowest hospital bill
 * - Average hospital bill
 * - Total hospital revenue
 * - Names of admitted patients
 * 
 * Student Tasks
 * Design a program using multiple reusable functions.
 * 
 * Requirements
 * - Create at least 8 non-void functions.
 * - Create 1 void function to print the report.
 * - Each function should perform only one responsibility.
 * - printHospitalReport() must only display results.
 * - No duplicated calculations.
 */
const patients = [
    {
        id: "PT001",
        name: "Alya",
        age: 17,
        department: "Pediatrics",
        admitted: true,
        bill: 850000
    },
    {
        id: "PT002",
        name: "Budi",
        age: 45,
        department: "Cardiology",
        admitted: false,
        bill: 1200000
    },
    {
        id: "PT003",
        name: "Citra",
        age: 68,
        department: "Cardiology",
        admitted: true,
        bill: 2500000
    },
    {
        id: "PT004",
        name: "Dimas",
        age: 33,
        department: "Orthopedics",
        admitted: true,
        bill: 640000
    },
    {
        id: "PT005",
        name: "Eka",
        age: 14,
        department: "Pediatrics",
        admitted: false,
        bill: 350000
    }
];
type Patient = {
    id: string;
    name: string;
    age: number;
    department: string;
    admitted: boolean;
    bill: number;
}

function TotalPatients(data: Patient[]): number {
    return data.length;
}

function admittedPatients(data: Patient[]): number {
    return data.filter(item => item.admitted).length;
}

function dischargedPatients(data: Patient[]): number {
    return data.filter(item => !item.admitted).length;
}

function eachDepartment(data: Patient[]): { Orthopedics: number; Cardiology: number; Pediatrics: number } {
    let OrthopedicsCount: number = 0;
    let PediatricsCount: number = 0;
    let CardiologyCount: number = 0;
    
    for (let i = 0; i < data.length; i++) {
        let current = data[i];
        let currentDepartment = current.department;
        if (currentDepartment === "Cardiology") {
            CardiologyCount++;
        } else if (currentDepartment === "Orthopedics") {
            OrthopedicsCount++;
        } else {
            PediatricsCount++;
        }
    }
    return {
        Orthopedics: OrthopedicsCount,
        Cardiology: CardiologyCount,
        Pediatrics: PediatricsCount,
    };
}

function HighestBill(data: Patient[]): number {
    const bills = data.map(item => item.bill);
    return Math.max(...bills);
}

function LowestBill(data: Patient[]): number {
    const bills = data.map(item => item.bill);
    return Math.min(...bills);
}

function Averagebills(data: Patient[]): number {
    const total = TotalBills(data);
    return total / data.length;
}

function TotalBills(data: Patient[]): number {
    return data.reduce((acc, curr) => acc + curr.bill, 0);
}

function getAdmittedPatientNames(data: Patient[]): string[] {
    return data
        .filter(item => item.admitted)
        .map(item => item.name);       
}

function printHospitalReport(data: Patient[]): void {
    console.log("         DAILY HOSPITAL REPORT           ");
    console.log(`Total Patients             : ${TotalPatients(data)}`);
    console.log(`Total Admitted Patients    : ${admittedPatients(data)}`);
    console.log(`Total Discharged Patients  : ${dischargedPatients(data)}`);
    
    const admittedNames = getAdmittedPatientNames(data);
    console.log(`Names of Admitted Patients : ${admittedNames.join(", ")}`);
    
    console.log("Department");
    const { Cardiology, Orthopedics, Pediatrics } = eachDepartment(data);
    console.log(`Cardiology Department      : ${Cardiology}`);
    console.log(`Orthopedics Department     : ${Orthopedics}`);
    console.log(`Pediatrics Department      : ${Pediatrics}`);
    
    console.log("Statistics");
    console.log(`Highest Hospital Bill      : Rp ${HighestBill(data).toLocaleString()}`);
    console.log(`Lowest Hospital Bill       : Rp ${LowestBill(data).toLocaleString()}`);
    console.log(`Average Hospital Bill      : Rp ${Averagebills(data).toLocaleString()}`);
    console.log(`Total Hospital Revenue     : Rp ${TotalBills(data).toLocaleString()}`);
}

printHospitalReport(patients)   