/**
 * @param {String} token
 * @param {Array} values
 * @param {String} id
 */
export const updateServiceApi = async (token, values, id) => {
	var myHeaders = new Headers();
	myHeaders.append('Authorization', `Bearer ${token}`);
	myHeaders.append('Content-Type', 'application/json');

	var raw = JSON.stringify(values);

	var requestOptions = {
		method: 'PUT',
		headers: myHeaders,
		body: raw,
		redirect: 'follow',
	};

	var val;

	await fetch(
		`http://${process.env.EXPO_PUBLIC_API_HOST}/api/services/${id}`,
		requestOptions,
	)
		.then((response) => response.json())
		.then((result) => {
			val = result;
		})
		.catch((error) => console.log('error', error));
	return val;
};
