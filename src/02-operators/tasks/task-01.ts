/**
 * The school cafeteria sells lunch packages to students. Today, Raka purchased 3 fried rice meals, each costing Rp18,000, and 2 bottles of mineral water, each costing Rp5,000. Because he is a member of the student council, he received a Rp10,000 discount.
 * The cashier wants to calculate:
 *  - Total price of fried rice
 *  - Total price of drinks
 *  - Total price before discount
 *  - Final amount to be paid
 *
 * Task:
 * 1. Use operators to calculate:
 *  - Total food price
 *  - Total drink price
 *  - Grand total
 *  - Final payment
 * 2. Display the calculation results.
 */     

let friedchickenprice : number =18000;
let mineralwaterprice : number=5000;
const member : boolean= true;
const memberdiscount : number = 10000;

const totalprice = {
    hitung:(friedchickenprice: number, mineralwaterprice: number, friedchickenbought: number, mineralwaterbought: number, member: boolean ) =>
    (
        (friedchickenprice * friedchickenbought) + (mineralwaterbought * mineralwaterprice) - 10000
        
    )
}
const pembelian = [
    totalprice.hitung(18000, 5000, 3,2, true)
]
console.log(pembelian)