class Book {
	constructor(title, author) {
		this.title = title;
		this.author = author;
	}
}

class Ebook extends Book {
	#fileSize;
	
	constructor(title, author, fileSize) {
		super(title, author);
		this.#fileSize = fileSize; // mb
	}
	
	info() {
		console.log(`${this.title} oleh ${this.author} (${this.#fileSize}MB)`);
	}
}

let book1 = new Book("asdlkasjdkl", "gwejh");

let ebook1 = new Ebook("asldkjasd", "gwejh", 69420);
ebook1.info();