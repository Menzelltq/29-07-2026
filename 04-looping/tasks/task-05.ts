/**
 * A programming competition stores participants' scores in the following array.
 * 
 * 
 * Competition Rules
 * Gold Medal : score ≥ 95
 * Silver Medal : score 85–94
 * Bronze Medal : score 75–84
 * No Medal : below 75
 * 
 * 
 * Student Tasks
 * Using a loop, calculate:
 * - Number of Gold Medal winners
 * - Number of Silver Medal winners
 * - Number of Bronze Medal winners
 * - Number of students without medals
 * - Average competition score
 */

const scores = [
    98, 76, 85, 62, 91,
    73, 88, 59, 100, 81,
    67, 79, 94, 83, 71,
    96, 65, 87, 74, 90
];
    let bronzemedalcount: number = 0;
    let silvermedalcount: number = 0;
    let goldmedalcount: number = 0;
    let nomedalcount: number = 0;


for(let i = 0; i < scores.length; i++) {
    const score = scores[i];
    let medal: string;
    if(score >= 95) {
        medal = 'Gold Medal';
        goldmedalcount++;
    } else if(score >= 85) {
        medal = 'Silver Medal';
        silvermedalcount++;
    } else if(score >= 75) {
        medal = 'Bronze Medal';
        bronzemedalcount++;
    } else {
        medal = 'No Medal';
        nomedalcount++;
    }

}
console.log(`Number of Gold Medal winners: ${goldmedalcount}`);
console.log(`Number of Silver Medal winners: ${silvermedalcount}`);
console.log(`Number of Bronze Medal winners: ${bronzemedalcount}`);
console.log(`Number of students without medals: ${nomedalcount}`);
console.log(`Average competition score: ${(scores.reduce((acc, curr) => acc + curr, 0) / scores.length).toFixed(2)}`);