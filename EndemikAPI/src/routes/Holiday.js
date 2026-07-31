const express = require("express");
const router = new express.Router();
const HolidayController = require("../controllers/HolidayController");
const isLoggedIn = require("../middlewares/isLoggedIn");
const hasAccessRole = require("../middlewares/hasAccessRole");

router
	.route("/holidays/:id")
	.put(
		isLoggedIn,
		hasAccessRole(["DSI", "Direction", "RH", "Employée", "Développeur"]),
		HolidayController.updateHoliday
	)
	.get(
		isLoggedIn,
		hasAccessRole(["DSI", "Direction", "RH", "Employée", "Développeur"]),
		HolidayController.getHolidayByID
	)
	.delete(
		isLoggedIn,
		hasAccessRole(["DSI", "Direction", "RH", "Employée", "Développeur"]),
		HolidayController.deleteHoliday
	);
router
	.route("/holidays/service/:idService")
	.get(
		isLoggedIn,
		hasAccessRole(["DSI", "Direction", "RH", "Employée", "Développeur"]),
		HolidayController.getHolidaysByService
	);

router
	.route("/holidays")
	.post(
		isLoggedIn,
		hasAccessRole(["DSI", "Direction", "RH", "Employée", "Développeur"]),
		HolidayController.addHoliday
	)
	.get(
		isLoggedIn,
		hasAccessRole(["Direction", "RH", "DSI", "Employée", "Développeur"]),
		HolidayController.getAllHolidays
	)
	.delete(isLoggedIn, hasAccessRole(["Développeur", "DSI"]), HolidayController.deleteAllHolidays);

router
	.route("/holidays/user/:id")
	.get(
		isLoggedIn,
		hasAccessRole(["DSI", "Direction", "RH", "Employée", "Développeur"]),
		HolidayController.getHolidaysByUser
	);

router.route("/holidays/status/:status/:id").get(HolidayController.updateHolidayStatus);

module.exports = router;
