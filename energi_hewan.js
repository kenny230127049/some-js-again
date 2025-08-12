class Animal {
	#energy = 0;
	
	eat(amount) {
		this.#energy += amount;
	}
	
	sleep(timeHours) {
		this.#energy += (timeHours * 10);
	}
	
	checkEnergy() {
		console.log(this.#energy);
	}
}

class Dog extends Animal {
	eat(amount) {
		super.eat(amount * 2.5);
	}
}

const dog = new Dog();

dog.eat(1337);
dog.checkEnergy();

dog.sleep(10);
dog.checkEnergy();