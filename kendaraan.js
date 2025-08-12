function clamp(num, min, max) {
	return Math.min(Math.max(num, min), max);
}

class Vehicle {
	#speed = 0;
	
	accelerate(amount) {
		this.#speed += amount;
		this.#speed = clamp(this.#speed, 0, 180);
	}
	
	brake(amount) {
		this.#speed -= amount;
		this.#speed = clamp(this.#speed, 0, 180);
	}
	
	checkSpeed() {
		console.log(this.#speed);
	}
}

class Car extends Vehicle {
	accelerate(amount) {
		console.log("Car accelerating");
		super.accelerate(amount);
	}
}

const car1 = new Car();
car1.accelerate(32);
car1.checkSpeed();