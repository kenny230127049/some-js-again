class Product {
	constructor(name) {
		this.name = name;
	}
	
	display() {
		console.log(`produk: ${this.name}`);
	}
}

class Clothing extends Product {
	constructor(name, size) {
		super(name);
		this.size = size;
	}
	
	display() {
		console.log(`produk: ${this.name}, ukuran: ${this.size}`);
	}
}

const product1 = new Product("produk1");
product1.display();

const clothing1 = new Clothing("baju pemulung", "xxxxxxxxxl");
clothing1.display();