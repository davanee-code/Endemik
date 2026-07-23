import React from 'react';
import { View } from 'react-native';
import { HeaderCustom, AddHoliday, Card } from '../../components';

export const HolidaysRequest = ({ navigation }) => {
	return (
		<View style={{ flex: 1 }}>
			<HeaderCustom title="Ma demande" navigation={navigation} />
			<View style={{ flex: 1 }}>
				<AddHoliday />
			</View>
		</View>
	);
};
