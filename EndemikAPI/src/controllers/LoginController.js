const bcrypt = require('bcrypt');
const EmployeeSchema = require('../models/Employee');
const jwt = require('jsonwebtoken');
const { ForgotPassword } = require('./NotificationController');

var LoginController = {
	async auth(req, res) {
		var email = req.body.email;
		var password = req.body.password;

		try {
			let employee = await EmployeeSchema.findOne({
				mail: email,
				active: true,
			});
			if (!employee) throw new Error();

			let match = bcrypt.compareSync(password, employee.password);
			if (!match) throw new Error();

			token = jwt.sign(
				{
					_id: employee._id,
				},
				process.env.SECRET_JWT,
				{ expiresIn: 60 * 60 },
			);

			res.send({
				token: token,
			});
		} catch (err) {
			res.status(401).send({
				message: 'error when connection',
				error: 'Incorrect email or password',
				code: '34',
			});
		}
	},

	async register(req, res) {
		try {
			const { firstName, lastName, mail, password, date_birth, arrival_date } =
				req.body;

			if (!firstName || !lastName || !mail || !password) {
				return res.status(400).send({
					message: 'Missing required fields',
					code: '36',
				});
			}

			const existingUser = await EmployeeSchema.findOne({ mail });
			if (existingUser) {
				return res.status(409).send({
					message: 'Email already registered',
					code: '37',
				});
			}

			const hashedPassword = await bcrypt.hash(password, 10);
			req.body.password = hashedPassword;

			if (date_birth) req.body.date_birth = new Date(date_birth);
			if (arrival_date) req.body.arrival_date = new Date(arrival_date);

			const newEmployee = new EmployeeSchema(req.body);

			await newEmployee.save();

			res.status(201).send({
				message: 'Registration successful',
				user: {
					id: newEmployee._id,
					mail: newEmployee.mail,
				},
			});
		} catch (err) {
			console.error(err);
			res.status(500).send({
				message: 'Server error during registration',
				code: '38',
			});
		}
	},

	async logout(req, res) {
		var id = req.body.id;
		try {
			const token = req.body.token;
			token = '';
			res.send({
				token: token,
			});
		} catch (error) {
			res.status(401).send({
				message: 'error when disconnection',
				error: "Can't logout",
				code: '35',
			});
		}
	},
};

module.exports = LoginController;
