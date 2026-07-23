import React, { useContext, useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import color from '../../constants/color';
import { AuthContext } from '../../context/AuthContext';
import { Card } from '../Card';

export const Settings = () => {
	const { token, user } = useContext(AuthContext);
	const employee = user;
	const [loading, setLoading] = React.useState(true);

	return (
		<View
			style={{ flex: 1, paddingVertical: 40, paddingHorizontal: 20, gap: 40 }}
		>
			<Card>
				<Text>Notifiations</Text>
			</Card>
		</View>
	);
};
