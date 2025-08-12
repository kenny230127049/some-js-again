class User {
	#password;

	constructor(password) {
		this.#password = password;
	}

	checkPassword(input) {
		console.log((input == this.#password) ? "benar" : "salah");
	}
}

const user = new User("1234");
user.checkPassword("lsdkjdlkajdslkajdlkajdaklsdj");
user.checkPassword("1234");

