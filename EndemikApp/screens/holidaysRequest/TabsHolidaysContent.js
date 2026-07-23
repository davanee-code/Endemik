import * as React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HolidaysRequest } from './HolidaysRequest';
import { HolidaysHistory } from './HistoryHolidays';
import { Icon } from 'react-native-elements';
import color from '../../constants/color';

const Tab = createBottomTabNavigator();

export const TabsHolidaysContent = () => {
	return (
		<Tab.Navigator
			screenOptions={({ route }) => ({
				headerShown: false,
				tabBarIcon: ({ focused }) => {
					let iconName;
					let iconColor;

					if (route.name === 'Demande') {
						iconName = 'calendar-plus';
						iconColor = focused ? color.COLORS.PRIMARY : color.COLORS.GREY;
					} else if (route.name === 'Historique') {
						iconName = 'history';
						iconColor = focused ? color.COLORS.PRIMARY : color.COLORS.GREY;
					}

					return (
						<Icon name={iconName} type="font-awesome-5" color={iconColor} />
					);
				},
			})}
			tabBarOptions={{
				activeTintColor: color.COLORS.PRIMARY,
				inactiveTintColor: color.COLORS.GREY,
			}}
		>
			<Tab.Screen name="Demande" component={HolidaysRequest} />
			<Tab.Screen name="Historique" component={HolidaysHistory} />
		</Tab.Navigator>
	);
};
