function sumUpTo(n: number): number {
  let count: number = 0;
  for(let i = 1; i <= n; i++){
    count += i; 
  }
  return count; 
}

console.log("sumUpTo(10):", sumUpTo(10)); // Output: 55

