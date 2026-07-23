const mongoose = require("mongoose");
require("dotenv").config();

const uri = `mongodb://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:27017/${process.env.DB_NAME}?authSource=admin`;

mongoose
	.connect(uri)
	.then(() => console.log("✅ Connexion MongoDB réussie"))
	.catch((err) => console.error("❌ Erreur MongoDB:", err));
