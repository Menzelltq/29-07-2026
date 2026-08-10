/**
 * A warehouse stores the stock quantity of each product in following array.
 * Warehouse Rules:
 * - Out of Stock → quantity = 0
 * - Low Stock → quantity < 10
 * - Safe Stock → quantity ≥ 10
 * 
 * Students have to Calculate:
 * - Number of Out of Stock products
 * - Number of Low Stock products
 * - Number of Safe Stock products
 * - Total inventory
 * - Average stock quantity
 */

const stocks = [
    25, 0, 18, 6, 42,
    9, 0, 55, 13, 2,
    30, 8, 41, 0, 16
];
let outOfStockCount: number = 0;
let lowStockCount: number = 0;
let safeStockCount: number = 0;

for(let i = 0; i < stocks.length; i++) {
    const stock = stocks[i];
    let status: string;

    if(stock === 0) {
        status = 'Out of Stock';
        outOfStockCount++;
    } else if(stock < 10) {
        status = 'Low Stock';
        lowStockCount++;
    }
    else {
        status = 'Safe Stock';
        safeStockCount++;
    }
}
console.log(`Number of Out of Stock products: ${outOfStockCount}`);
console.log(`Number of Low Stock products: ${lowStockCount}`);
console.log(`Number of Safe Stock products: ${safeStockCount}`);
console.log(`Total inventory: ${stocks.reduce((acc, curr) => acc + curr, 0)}`);
console.log(`Average stock quantity: ${(stocks.reduce((acc, curr) => acc + curr, 0) / stocks.length).toFixed(2)}`);