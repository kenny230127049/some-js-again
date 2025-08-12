class Payment {
	#amount = 0;

	constructor(amount) {
		this.#amount = amount;
	}

	_getAmount() {
		return this.#amount;
	}

	process() {
		console.log(`memproses pembayaran sebesar ${this._getAmount()}`);
	}
}

class CreditCardPayment extends Payment {
	process() {
		console.log(`memproses pembayaran kartu kredit sebesar ${super._getAmount()}`);
	}
}

let payment = new Payment(32);
payment.process()

let creditCardPayment = new CreditCardPayment(69420);
creditCardPayment.process()
