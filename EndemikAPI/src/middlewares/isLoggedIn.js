const jwt = require("jsonwebtoken");
const EmployeeSchema = require("../models/Employee");

const isLoggedIn = async (req, res, next) => {
	try {
		const token = req.header("Authorization").replace("Bearer ", "");
		if (!token) return res.status(401).json({ code: "NO_TOKEN" });
		// const decoded = jwt.verify(token, process.env.SECRET_JWT);
		const payload = jwt.verify(token, process.env.SECRET_JWT);

		const employee = await EmployeeSchema.findOne({ _id: payload._id })
			.populate("id_service")
			.populate("id_role");

		if (!employee) {
			throw "Invalid employee id";
		}

		req.token = token;
		req.employee = employee;
		next();
	} catch (err) {
		if (err.name === "TokenExpiredError") {
			return res.status(401).json({ code: "TOKEN_EXPIRED" });
		}
		return res.status(401).json({ code: "INVALID_TOKEN" });
	}
};

module.exports = isLoggedIn;
