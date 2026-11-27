/**
 * Module 08: Generics & Type Utilities — Task 01
 *
 * Instructions:
 * 1. Implement the generic functions and types as described.
 * 2. Run: npm run example src/08-generics/tasks/task-01.ts
 */

function getFirst<T>(arr: T[]): T | undefined {
  return arr[0];
}

function swap<T, U>(a: T, b: U): [U, T] {
  return [b, a];
}

interface Pair<K, V> {
  key: K;
  value: V;
}

type Employee = {
  id: number;
  name: string;
  department: string;
  salary: number;
};

type EmployeePreview = Pick<Employee, "id" | "name" | "department">;

// --- Tests (do not modify) ---
console.log("getFirst([1,2,3]):", getFirst([1, 2, 3])); // expected: 1
console.log('getFirst(["a","b"]):', getFirst(["a", "b"])); // expected: "a"
console.log("swap(1, 'hello'):", swap(1, "hello")); // expected: ["hello", 1]

const pair: Pair<string, number> = { key: "score", value: 95 };
console.log("Pair:", pair);

const preview: EmployeePreview = { id: 1, name: "Alice", department: "Engineering" };
console.log("EmployeePreview:", preview);
