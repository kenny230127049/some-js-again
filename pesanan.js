class Order {
	#status = "pending";
	
	getStatus() {
		console.log(this.#status);
	}

	setStatus(status) {
		if (status == "delivered" || status == "cancelled") {
			this.#status = status;
		}
	}
}

let order = new Order();
order.getStatus();
order.setStatus("engulfed in flames");
order.getStatus();
order.setStatus("delivered");
order.getStatus();

