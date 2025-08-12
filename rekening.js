class Account {
	#balance = 0;

	deposit(amount) {
		this.#balance += amount;
	}
	
	withdraw(amount) {
		if (amount > this.#balance) {
			throw new Error("amount cannot exceed balance");
		}
		
		this.#balance -= amount;
	}
	
	getBalance() {
		return this.#balance;
	}
}

class SavingsAccount extends Account {
	withdraw(amount) {
		let balance = super.getBalance();
		if (amount > (balance / 2)) {
			throw new Error("amount cannot exceed 50% of balance");
		}
		
		super.withdraw(amount);
	}
}

const savingsAccount = new SavingsAccount();
savingsAccount.deposit(1000);
savingsAccount.withdraw(500);
console.log(savingsAccount.getBalance());

