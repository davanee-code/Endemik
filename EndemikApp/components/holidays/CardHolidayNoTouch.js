import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Icon } from 'react-native-elements';
import color from '../../constants/color';
import { formatDisplay } from '../../function/';
import { CardHolidays } from './CardHoliday';
import { FontAwesome5 } from '@expo/vector-icons';

export const CardHolidayNoTouch = ({ item }) => {
	return (
		<View style={styles.card}>
			<CardHolidays status={item.status} />
			<View
				style={{
					flex: 1,
					display: 'flex',
					justifyContent: 'space-evenly',
					paddingHorizontal: 8,
				}}
			>
				<Text style={{}}>{formatDisplay(item.current_date, true)}</Text>
				{item.id_requester_employee.firstName && (
					<View style={{ flexDirection: 'row' }}>
						<Text style={styles.firstName}>
							{item.id_requester_employee.firstName}
						</Text>
						<Text>{item.id_requester_employee.lastName}</Text>
					</View>
				)}
				<Text style={styles.type}>{item.type}</Text>
				<View style={styles.dates}>
					<Icon
						name="calendar-alt"
						color={color.COLORS.GREY}
						size={18}
						type="font-awesome-5"
					/>
					<Text style={{}}>{formatDisplay(item.starting_date)}</Text>
					<Icon
						name="arrow-alt-circle-right"
						color={color.COLORS.GREY}
						size={18}
						type="font-awesome-5"
					/>
					<Text style={{}}>{formatDisplay(item.ending_date)}</Text>
				</View>
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	card: {
		backgroundColor: color.COLORS.LIGHTGREY,
		borderRadius: 10,
		borderColor: color.COLORS.GREY,
		borderWidth: 1,
		flexDirection: 'row',
		minHeight: 100,
	},
	button: {
		borderTopColor: color.COLORS.GREY,
		borderWidth: 1,
	},
	dates: {
		flexDirection: 'row',
		display: 'flex',
		justifyContent: 'space-evenly',
		alignItems: 'center',
	},
	column: {
		flexDirection: 'column',
	},

	textStatus: {
		color: color.COLORS.WHITE,
		alignSelf: 'center',
		flex: 1,
		fontSize: 13,
	},
	type: {
		fontStyle: 'italic',
		fontWeight: 'bold',
		textTransform: 'uppercase',
	},
	firstName: {
		textTransform: 'capitalize',
		marginRight: 5,
		marginLeft: 20,
	},
});
