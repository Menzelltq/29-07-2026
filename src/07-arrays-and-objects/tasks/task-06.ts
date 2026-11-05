/**
 * A school library records book borrowing transactions.
 * Tasks:
 * 1. Find all borrowing transactions for "Andi".
 * 2. Find the book information for every borrowing transaction.
 * 3. Find students who borrowed a programming book.
 * 4. Calculate the total number of borrowing transactions.
 * 5. Calculate the average borrowing duration.
 * 6. Find students who borrowed books for more than 7 days.
 */

const books = [
    { id: 1, title: "Clean Code", category: "Programming", stock: 3 },
    { id: 2, title: "Atomic Habits", category: "Self Development", stock: 5 },
    { id: 3, title: "The Pragmatic Programmer", category: "Programming", stock: 2 },
    { id: 4, title: "Design Patterns", category: "Programming", stock: 1 },
];

const borrowings = [
    { student: "Andi", bookId: 1, days: 7 },
    { student: "Budi", bookId: 2, days: 3 },
    { student: "Citra", bookId: 1, days: 10 },
    { student: "Deni", bookId: 3, days: 5 },
    { student: "Eka", bookId: 1, days: 4 },
    { student: "Andi", bookId: 3, days: 8 },
];

const andiBorrowings = borrowings.filter((borrowing) => borrowing.student === "Andi");
const borrowingsWithBooks = borrowings.map((borrowing) => ({
    ...borrowing,
    book: books.find((book) => book.id === borrowing.bookId),
}));
const programmingBookBorrowers = [
    ...new Set(
        borrowingsWithBooks
            .filter((borrowing) => borrowing.book?.category === "Programming")
            .map((borrowing) => borrowing.student)
    ),
];
const borrowingCount = borrowings.length;
const averageBorrowingDuration =
    borrowings.reduce((total, borrowing) => total + borrowing.days, 0) / borrowingCount;
const longBorrowers = borrowings.filter((borrowing) => borrowing.days > 7);

console.log("Andi's borrowings:", andiBorrowings);
console.log("Borrowings with book information:", borrowingsWithBooks);
console.log("Students who borrowed programming books:", programmingBookBorrowers);
console.log("Total borrowing transactions:", borrowingCount);
console.log("Average borrowing duration:", averageBorrowingDuration);
console.log("Borrowings longer than 7 days:", longBorrowers);