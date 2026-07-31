/**
 * A hotel calculates a guest's payment based on the following information.
 * | Information          | Value  |
 * | -------------------- | ------ |
 * | Room Price per Night | 650000 |
 * | Nights Stayed        | 4      |
 * | Service Charge       | 120000 |
 * | Tax                  | 11%    |
 * | VIP Member           | Yes    |
 * 
 * Business Rules
 * - VIP guests receive a 12% room discount.
 * - Tax is calculated after the discount.
 * - Service charge is not discounted.
 * - The hotel also offers free breakfast if the guest stays at least 3 nights or is a VIP member.
 * 
 * The system must calculate:
 * - Room subtotal
 * - Discount
 * - Tax
 * - Final payment
 * - Whether the guest is eligible for free breakfast
 */
const Roomprice : number=650000
const nightsStayed: number=4
const service : number=120000
const Tax : number = 89
const vip : boolean = true;
const vipdiscount = vip ? 88 : 100
const freebreakfast = nightsStayed>=3 ? "Free breakfast" : "No free breakfast"

const totalprice = (((Roomprice*vipdiscount)*nightsStayed) + service * Tax)

console.log("Total price: ", totalprice,"&", freebreakfast)

