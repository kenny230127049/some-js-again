class Vehicle {
	move() {
		console.log("kendaraan bergerak");
	}
}

class Car extends Vehicle {
	move() {
		console.log("mobil berjalan di jalan raya");
	}
}

class Boat extends Vehicle {
	move() {
		console.log("perahu berlayar di laut");
	}
}

let vehicle = new Vehicle();
vehicle.move();

let car = new Car();
car.move();

let boat = new Boat();
boat.move();
