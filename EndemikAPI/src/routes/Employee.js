const express = require("express");
const router = new express.Router();
const EmployeeController = require("../controllers/EmployeeController");
const NotificationController = require("../controllers/NotificationController");
const UploadPicture = require("../middlewares/UploadPicture");
const isLoggedIn = require("../middlewares/isLoggedIn");
const hasAccessRole = require("../middlewares/hasAccessRole");

router
	.route("/employees/roles")
	.get(
		isLoggedIn,
		hasAccessRole(["DSI", "Direction", "Dévelopeur", "RH"]),
		EmployeeController.getAllRoles
	);

router
	.route("/employees")
	.post(
		isLoggedIn,
		hasAccessRole(["DSI", "Direction", "Dévelopeur", "RH"]),
		UploadPicture.single("photo"),
		EmployeeController.addEmployee
	)
	.get(
		isLoggedIn,
		hasAccessRole(["DSI", "Direction", "RH", "Dévelopeur"]),
		EmployeeController.getAllEmployees
	);

router.route("/employees/updatePassword/:mail").get(EmployeeController.updatePassword);

router
	.route("/employees/:id")
	.put(
		isLoggedIn,
		hasAccessRole(["DSI", "Direction", "Dévelopeur", "RH"]),
		UploadPicture.single("photo"),
		EmployeeController.updateEmployee
	)
	.delete(
		isLoggedIn,
		hasAccessRole(["DSI", "Direction", "Dévelopeur", "RH"]),
		EmployeeController.deleteEmployee
	)
	.get(
		isLoggedIn,
		hasAccessRole(["DSI", "Direction", "RH", "Employée", "Dévelopeur"]),
		EmployeeController.getEmployeeById
	);

router
	.route("/employees/forgotPassword/:mail")
	.get(NotificationController.ForgotPasswordToDirection);

module.exports = router;
