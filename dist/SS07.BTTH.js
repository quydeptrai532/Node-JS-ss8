class Book {
    constructor(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
}
class EBook extends Book {
    constructor(id, title, author, year, fileSize) {
        super(id, title, author, year);
        this.fileSize = fileSize;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    getBookById(id) {
        return this.books.find(book => book.id === id);
    }
    removeBook(id) {
        const index = this.books.findIndex(book => book.id === id);
        if (index !== -1) {
            this.books.splice(index, 1);
        }
        else {
            console.log("Không tìm thấy sách để xóa");
        }
    }
    updateBook(id, updatedBook) {
        const index = this.books.findIndex(book => book.id === id);
        if (index !== -1) {
            this.books[index] = updatedBook;
        }
        else {
            console.log("Không tìm thấy sách để cập nhật");
        }
    }
    listBooks() {
        return this.books;
    }
    findBooksByTitleOrAuthor(searchTerm) {
        const term = searchTerm.toLowerCase();
        return this.books.filter(book => book.title.toLowerCase().includes(term) ||
            book.author.toLowerCase().includes(term));
    }
    findBooksByYear(year) {
        return this.books.filter(book => book.year === year);
    }
    getTotalBooks() {
        return this.books.length;
    }
}
// Thử nghiệm
const library = new Library();
const book1 = new Book(1, "The Hobbit", "J.R.R. Tolkien", 1937);
const book2 = new Book(2, "Harry Potter", "J.K. Rowling", 1997);
const ebook1 = new EBook(3, "Digital Fortress", "Dan Brown", 1998, 2.5);
library.addBook(book1);
library.addBook(book2);
library.addBook(ebook1);
console.log("Tất cả sách:", library.listBooks());
console.log("Tìm sách ID 2:", library.getBookById(2));
library.updateBook(2, new Book(2, "Harry Potter and the Chamber of Secrets", "J.K. Rowling", 1998));
console.log("Sau khi cập nhật:", library.getBookById(2));
library.removeBook(1);
console.log("Sau khi xóa sách ID 1:", library.listBooks());
console.log("Tìm sách theo tên/ tác giả 'Dan':", library.findBooksByTitleOrAuthor("Dan"));
console.log("Tổng số sách:", library.getTotalBooks());
console.log("Tìm sách năm 1998:", library.findBooksByYear(1998));
