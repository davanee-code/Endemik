/**
 * @param {String} token
 * @param {Array} values
 */
export const addServiceApi = async (token, values) => {
	var myHeaders = new Headers();
	myHeaders.append('Authorization', `Bearer ${token}`);
	myHeaders.append('Content-Type', 'application/json');

	var raw = JSON.stringify(values);

	var requestOptions = {
		method: 'POST',
		headers: myHeaders,
		body: raw,
		redirect: 'follow',
	};

	var val;

	await fetch(
		`http://${process.env.EXPO_PUBLIC_API_HOST}/api/services`,
		requestOptions,
	)
		.then((response) => response.json())
		.then((result) => {
			val = result;
		})
		.catch((error) => console.log('error', error));
	return val;
};
