/**
 * An online store wants to generate a daily sales dashboard. All transaction amounts are stored in an array.
 * Instead of writing one long program, the development team decides to split the calculations into reusable functions.
 * The dashboard should display:
 * - Total sales
 * - Highest transaction
 * - Lowest transaction
 * - Average transaction
 * - Number of transactions above Rp500,000
 * 
 * Student Tasks
 * Create the following functions:
 */

import { count } from "node:console";

const sales = [
  125000,
  780000,
  250000,
  99000,
  540000,
  670000,
  180000,
  450000,
  310000,
  820000
];

function calculateTotalSales(sales: number[]): number {
  const totalSales = sales.reduce((acc, curr) => acc + curr, 0)
  return totalSales
}

function findHighestTransaction(sales: number[]): number {
  const highestSales = Math.max(...sales);
  return highestSales
}

function findLowestTransaction(sales: number[]): number {
  const lowestsales = Math.min(...sales);
  return lowestsales
}

function calculateAverageSale(sales: number[]): number {
  const averageScore = sales.reduce((acc, curr) => acc + curr, 0) / sales.length;
  return averageScore
}

function countLargeTransactions(sales: number[], minimumAmount: number): number {
 let LargeTransactions: number = 0;
 for(let i = 0; i < sales.length; i++){
  if(sales[i]>minimumAmount){
    LargeTransactions++
  } else {

  }
  
 }
 return LargeTransactions 
}

console.log(`Total sales is: ${calculateTotalSales(sales)}`)
console.log(`Highest sales is: ${findHighestTransaction(sales)}`)
console.log(`Lowest sales is: ${findLowestTransaction(sales)}`)
console.log(`Average sales is: ${calculateAverageSale(sales)}`)
console.log(`Large transactions count: ${countLargeTransactions(sales, 500000)}`)