export const formatDisplay = (date, withMonthName = false) => {
	date = new Date(date);

	let day = date.getDate().toString().padStart(2, "0");
	let month = (date.getMonth() + 1).toString().padStart(2, "0");
	let year = date.getFullYear();

	if (withMonthName) {
		// Tableau des mois abrégés en FR
		const months = [
			"janv.",
			"févr.",
			"mars",
			"avr.",
			"mai",
			"juin",
			"juil.",
			"août",
			"sept.",
			"oct.",
			"nov.",
			"déc.",
		];
		const monthName = months[date.getMonth()];
		return `${day} ${monthName} ${year}`;
	}

	return `${day}/${month}/${year}`;

	// let day = date.getDate();
	// if (day.toString().length < 2) {
	// 	day = "0" + day;
	// }

	// let month = date.getMonth() + 1;
	// if (month.toString().length < 2) {
	// 	month = "0" + month;
	// }

	// return day + "/" + month + "/" + date.getFullYear();
};
