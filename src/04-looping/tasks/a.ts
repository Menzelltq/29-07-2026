const scores = [
  90, 80, 70, 90, 80,
  95, 75, 80, 85, 70
]
let aGrade: number[] = [];
let bGrade: number[] = [];
let cGrade: number[] = [];
let dGrade: number[] = [];

for (let i = 0; i < scores.length; i++) {
    const score = scores[i];

    if (score >= 90) {
        aGrade.push(score);
    } else if (score >= 80) {
        bGrade.push(score);
    } else if (score >= 70) {
        cGrade.push(score);
    } else {
        dGrade.push(score);
    }
}

console.log(`Total nilai A (${aGrade.length}) : ${aGrade}`)
console.log(`Total nilai B (${bGrade.length}) : ${bGrade}`)
console.log(`Total nilai C (${cGrade.length}) : ${cGrade}`)
console.log(`Total nilai D (${dGrade.length}) : ${dGrade}`)