class ParkingSpot {
	#isOccupied = false;
	
	occupy() {
		this.#isOccupied = true;
	}
	
	vacate() {
		this.#isOccupied = false;
	}
	
	checkVacancy() {
		console.log(this.#isOccupied ? "occupied" : "vacant");
	}
}

class ElectricParkingSpot extends ParkingSpot {
	occupy(carType) {
		if (carType != "electric") {
			throw new Error("Only electric cars allowed");
		}

		super.occupy();
	}
}

const electricParkingSpot = new ElectricParkingSpot();
electricParkingSpot.occupy("electric");
electricParkingSpot.checkVacancy();

electricParkingSpot.vacate();
electricParkingSpot.checkVacancy();
// electricParkingSpot.occupy("skibidi");

