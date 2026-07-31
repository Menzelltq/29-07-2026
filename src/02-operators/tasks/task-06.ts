/**
 * An internet café charges customers Rp8,000 per hour. 
 * Customers are billed for every started hour. If the total playing time exceeds 5 hours, they receive a 15% discount.
 * Today, a customer used a computer for:
 * 7 hours and 35 minutes
 * 
 * 
 * You need to determine:
 * - Total playing time in minutes
 * - Remaining minutes after full hours
 * - Total billed hours
 * - Total payment before discount
 * - Discount amount
 * - Final payment
 */
const customertime: number =455;
const priceperhour: number =8000;
let discount = customertime>=300 ? 85 : 100;
const isitdiscount = discount ? "discount" : "no discount";
const remainingcustomertime = 480-customertime;
const totalbill = ((customertime/60) * 8000)
const finalprice = (totalbill*discount)

console.log("Time in minutes : ", customertime,"Remaining time (minutes):", remainingcustomertime,"Total bill: ", totalbill,"Discount: ", isitdiscount, "Final price :",finalprice)
