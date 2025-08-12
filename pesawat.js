function clamp(num, min, max) {
	return Math.min(Math.max(num, min), max);
}

class Airplane {
	#altitude = 0;

	ascend(meters) {
		this.#altitude += meters;
		this.#altitude = clamp(this.#altitude, 0, 12000);
	}
	
	descend(meters) {
		this.#altitude -= meters;
		this.#altitude = clamp(this.#altitude, 0, 12000);
	}
	
	checkAltitude() {
		console.log(this.#altitude);
	}
}

class Jet extends Airplane {
	ascend(meters) {
		super.ascend(meters * 2);
	}
}

const jet = new Jet();
jet.ascend(6969);
jet.checkAltitude();