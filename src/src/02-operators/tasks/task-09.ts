/**
 * An online marketplace wants to calculate the customer's final payment and reward points after checkout.
 * The customer purchases the following items:
 * | Product             |  Price | Quantity |
 * | ------------------- | -----: | -------: |
 * | Mechanical Keyboard | 850000 |        1 |
 * | Wireless Mouse      | 275000 |        2 |
 * | Monitor Stand       | 420000 |        1 |
 * 
 * Customer Information:
 * | Information       | Value                            |
 * | ----------------- | -------------------------------- |
 * | Voucher Value     | 100000                           |
 * | Premium Member    | Yes                              |
 * | Reward Point Rate | 1 point for every Rp50,000 spent |
 * 
 * Business Rules:
 * - Premium members receive 10% discount.
 * - Voucher is deducted after the membership discount.
 * - Reward points are calculated from the final payment before tax.
 * - VAT is 11%.
 * - Free shipping is available if:
 * - Premium member OR
 * - Final payment before tax exceeds Rp1,500,000.
 * 
 * The checkout system must calculate:
 * - Product subtotal
 * - Membership discount
 * - Voucher deduction
 * - Payment before tax
 * - VAT
 * - Final payment
 * - Reward points
 * - Free shipping eligibility

 */
const keyboardPrice: number = 850000;
const wirelessMousePrice: number = 275000;
const monitorStandPrice: number = 420000;

const voucherValue: number = 100000;
const isPremiumMember: boolean = true;
const rewardPointRate: number = 50000;

const subtotal: number = keyboardPrice + (wirelessMousePrice * 2) + monitorStandPrice;
const membershipDiscount: number = isPremiumMember ? subtotal * 0.1 : 0;
const paymentBeforeVoucher: number = subtotal - membershipDiscount;
const paymentAfterVoucher: number = paymentBeforeVoucher - voucherValue;

const vat: number = paymentAfterVoucher * 0.11;
const finalPayment: number = paymentAfterVoucher + vat;     

const rewardPoints: number = Math.floor(paymentAfterVoucher / rewardPointRate);
const freeShippingEligibility: boolean = isPremiumMember || paymentAfterVoucher > 1500000;

console.log("Product Subtotal:", subtotal);
console.log("Membership Discount:", membershipDiscount);
console.log("Payment Before Voucher:", paymentBeforeVoucher);

console.log("Payment After Voucher:", paymentAfterVoucher);
console.log("VAT:", vat);
console.log("Final Payment:", finalPayment);
console.log("Reward Points Earned:", rewardPoints);
console.log("Free Shipping Eligibility:", freeShippingEligibility ? "Eligible" : "Not Eligible");

