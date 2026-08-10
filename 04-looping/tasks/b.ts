function filterAbove(numbers: number[], threshold: number): number[] {
  return numbers.filter((num: number) => num>threshold); 
}
console.log("filterAbove([1, 5, 3, 8, 2], 4):", filterAbove([1, 5, 3, 8, 2], 4)); // expected: [5, 8]
