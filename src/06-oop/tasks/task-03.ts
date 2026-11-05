/**
 * A school library wants to create a digital system for managing books.
 * 
 * Each book has:
 * - ISBN
 * - Title
 * - Author
 * - Total pages
 * - Borrowing status
 * 
 * The library wants to prevent users from directly changing the borrowing status.
 * Instead, the status can only change through:
 * - borrow()
 * - returnBook()
 * 
 * Business Rules
 * - A book can only be borrowed when: status = available
 * - When a book is borrowed: available → borrowed
 * - A borrowed book cannot be borrowed again.
 * - When the book is returned: borrowed → available
 * - An available book cannot be returned.
 * 
 * Tasks:
 * - create class Book that minimum has property and method below:
 *   - private status: string;
 *   - borrow()
 *   - returnBook()
 *   - showInfo()
 *   - isAvailable()
 * - implement class with at least 2 objects
 */

class Book {
  isbn: string;
  title: string;
  author: string;
  totalPages: number;
  private status: string;

  constructor(isbn: string, title: string, author: string, totalPages: number) {
    this.isbn = isbn;
    this.title = title;
    this.author = author;
    this.totalPages = totalPages;
    this.status = "available";
  }

  borrow() {
    if (this.status === "available") {
      this.status = "borrowed";
      console.log(`Buku "${this.title}" berhasil dipinjam.`);
    } else {
      console.log(`Buku "${this.title}" sedang dipinjam dan tidak bisa dipinjam lagi.`);
    }
  }

  returnBook() {
    if (this.status === "borrowed") {
      this.status = "available";
      console.log(`Buku "${this.title}" berhasil dikembalikan.`);
    } else {
      console.log(`Buku "${this.title}" tidak sedang dipinjam, sehingga tidak bisa dikembalikan.`);
    }
  }

  isAvailable(): boolean {
    return this.status === "available";
  }

  showInfo() {
    console.log(`ISBN: ${this.isbn}`);
    console.log(`Title: ${this.title}`);
    console.log(`Author: ${this.author}`);
    console.log(`Total Pages: ${this.totalPages}`);
    console.log(`Status: ${this.status}`);
    console.log("------------------------");
  }
}

const book1 = new Book("978-0141036144", "1984", "George Orwell", 328);
const book2 = new Book("978-0747532743", "Harry Potter and the Philosopher's Stone", "J.K. Rowling", 223);

book1.showInfo();
book2.showInfo();

book1.borrow();
book1.borrow();

book1.returnBook();
book1.returnBook();

console.log(`Apakah buku 2 tersedia? ${book2.isAvailable()}`);