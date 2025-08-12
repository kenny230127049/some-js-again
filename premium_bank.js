class Account {
	#balance = 0;
	
	_getBalance() {
		return this.#balance;
	}

	showBalance() {
		console.log(`saldo: ${this._getBalance()}`);
	}
}

class PremiumAccount extends Account {
	showBalance() {
		console.log(`saldo: ${this._getBalance()} (akun premium)`);
	}
}

let account = new Account();
account.showBalance();

let premiumAccount = new PremiumAccount();
premiumAccount.showBalance();
