const express = require("express");
const router = new express.Router();
const ServiceController = require("../controllers/ServiceController");
const isLoggedIn = require("../middlewares/isLoggedIn");
const hasAccessRole = require("../middlewares/hasAccessRole");

router
	.route("/services")
	.post(
		isLoggedIn,
		hasAccessRole(["Direction", "DSI", "Développeur"]),
		ServiceController.addService
	)
	.get(
		isLoggedIn,
		hasAccessRole(["Direction", "DSI", "Développeur"]),
		ServiceController.getAllServices
	)
	.delete(
		isLoggedIn,
		hasAccessRole(["Direction", "DSI", "Développeur"]),
		ServiceController.deleteAllServices
	);

router
	.route("/services/:id")
	.put(
		isLoggedIn,
		hasAccessRole(["Direction", "DSI", "Développeur"]),
		ServiceController.updateService
	)
	.get(
		isLoggedIn,
		hasAccessRole(["DSI", "Direction", "RH", "Employée", "Développeur"]),
		ServiceController.getServiceByID
	)
	.delete(
		isLoggedIn,
		hasAccessRole(["Direction", "DSI", "Développeur"]),
		ServiceController.deleteService
	);

module.exports = router;
