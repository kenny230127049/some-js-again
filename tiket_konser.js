class Ticket {
	#event;
	#price;

	constructor(event, price) {
		this.#event = event;
		this.#price = price;
		
		if (price >= 100000) {
			throw new Error("tiket terlalu mahal untuk tiket biasa");
		}
	}
	
	printTicket() {
		console.log(`tiket diprint (event: ${this.#event}, harga: ${this.#price})`);
	}
}

class VIPTicket extends Ticket {
	#event;
	#price;

	constructor(event, price) {
		super(event); // idk why but it doesnt work when i put price here
		this.#price = price;

		if (price < 100000) {
			throw new Error("tiket terlalu murah untuk tiket VIP");
		}
	}
	
	printTicket() {
		console.log(`tiket diprint (event: ${this.#event}, harga: ${this.#price}, VIP)`);
	}
}

const ticket1 = new Ticket("tiket geming", 42069);
ticket1.printTicket();

const vipTicket1 = new VIPTicket("tiket geming2", 1238091);
vipTicket1.printTicket();
