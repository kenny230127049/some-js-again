class HotelRoom {
	#isBooked = false;

	bookRoom() {
		this.#isBooked = true;
	}
	
	checkStatus() {
		console.log(this.#isBooked ? "dipesan" : "tersedia");
	}
}

const hotelRoom1 = new HotelRoom();

hotelRoom1.checkStatus();
hotelRoom1.bookRoom();
hotelRoom1.checkStatus();
