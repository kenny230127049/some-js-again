class Employee {
	#workingHours = 0;

	logHours(hours) {
		this.#workingHours += hours;
	}
	
	checkHours() {
		console.log(this.#workingHours);
	}
}

class RemoteEmployee extends Employee {
	logHours(hours) {
		if (hours > 8) {
			throw new Error("exceeded work limit");
		}
		super.logHours(hours);
	}
}

const remoteEmployee = new RemoteEmployee();
remoteEmployee.logHours(3);
remoteEmployee.checkHours();
remoteEmployee.logHours(1293);