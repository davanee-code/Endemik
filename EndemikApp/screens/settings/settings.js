import React, { useEffect, useContext } from 'react';
import { HeaderCustom } from '../../components/';
import { AuthContext } from '../../context/AuthContext';
import { Text, View } from 'react-native';
import { Settings } from '../../components';

export const SettingsScreen = ({ navigation }) => {
	const { token } = useContext(AuthContext);

	return (
		<View style={{ flex: 1 }}>
			<HeaderCustom title="Paramètres" navigation={navigation} />
			<Settings />
		</View>
	);
};
