import React, { useState, useContext, useEffect } from 'react';
import { StyleSheet, Text, View, Pressable, Platform } from 'react-native';
import { Formik } from 'formik';
import color from '../../constants/color';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Icon, Button, Input } from 'react-native-elements';
import { screen } from '../../styles';
import RadioForm, {
	RadioButton,
	RadioButtonInput,
	RadioButtonLabel,
} from 'react-native-simple-radio-button';
import { AuthContext } from '../../context/AuthContext';
import { ConfirmAddHoliday } from './ConfirmAddHoliday';
import { Card } from '../Card';
import { addHolidayApi } from '../../requestApi';
import { formatAPI, formatDisplay } from '../../function/';
import Ionicons from 'react-native-vector-icons/Ionicons';

export const AddHoliday = () => {
	const { user, token } = useContext(AuthContext);
	const today = new Date();
	const tomorrow = new Date(today);
	tomorrow.setDate(tomorrow.getDate() + 1);

	const [startDate, setStartDate] = useState(today);
	const [endDate, setEndDate] = useState(tomorrow);
	const [type, setType] = useState(0);

	const [showStart, setShowStart] = useState(Platform.OS === 'ios');
	const [showEnd, setShowEnd] = useState(Platform.OS === 'ios');

	const [showConfirm, setShowConfirm] = useState(false);
	const [loading, setLoading] = useState(true);
	const [resultAddHoliday, setResultAddHoliday] = useState('');

	const onChangeStartDate = (selectedDate) => {
		if (Platform.OS === 'android') setShowStart(false);
		if (selectedDate.type !== 'dismissed') {
			let timestamp = new Date(selectedDate.nativeEvent.timestamp);
			setStartDate(timestamp);
		}
	};

	const onChangeEndDate = (selectedDate) => {
		if (Platform.OS === 'android') setShowEnd(false);
		if (selectedDate.type !== 'dismissed') {
			let timestamp = new Date(selectedDate.nativeEvent.timestamp);
			setEndDate(timestamp);
		}
	};

	const showDatepickerStart = () => {
		setShowStart(true);
	};
	const showDatepickerEnd = () => {
		setShowEnd(true);
	};

	const addHoliday = async (holiday) => {
		if (!loading) {
			setLoading(true);
			await addHolidayApi(holiday, token, user).then((result) => {
				setResultAddHoliday(result);
			});
		}
	};

	useEffect(() => {
		setLoading(false);
	}, [resultAddHoliday]);

	useEffect(() => {
		if (resultAddHoliday._id && !loading) {
			setShowConfirm(true);
		}
	}, [loading]);

	const radio_props = [
		{ label: 'RTT', value: 0, name: 'rtt' },
		{ label: 'Congés payés', value: 1, name: 'congés payés' },
	];

	return (
		<View
			style={{ flex: 1, paddingVertical: 40, paddingHorizontal: 20, gap: 40 }}
		>
			<Card>
				<Formik
					initialValues={{
						note: 'Demande de congé',
						type: 'rtt',
						startDate: startDate,
						endDate: endDate,
					}}
					onSubmit={(values) => addHoliday(values)}
				>
					{({ handleChange, handleBlur, handleSubmit, values }) => (
						<View style={{ gap: 10, paddingTop: 20 }}>
							<Text style={{ fontSize: 16, fontWeight: 'bold' }}>
								Type de congé
							</Text>
							<View style={styles.row}>
								<RadioForm formHorizontal={true} animation={true}>
									{radio_props.map((obj, i) => (
										<RadioButton labelHorizontal={true} key={i}>
											<RadioButtonInput
												obj={obj}
												index={i}
												onPress={(value) => {
													setType(value);
													values.type = radio_props[value].name;
												}}
												isSelected={type === i}
												borderWidth={1}
												buttonInnerColor={color.COLORS.PRIMARY}
												buttonOuterColor={
													type === i ? color.COLORS.PRIMARY : color.COLORS.GREY
												}
												buttonSize={15}
												buttonOuterSize={23}
												buttonWrapStyle={{ marginLeft: 10 }}
											/>
											<RadioButtonLabel
												onPress={(value) => {
													setType(value);
													values.type = radio_props[value].name;
												}}
												obj={obj}
												index={i}
												labelHorizontal={true}
												labelStyle={{ fontSize: 15, color: color.COLORS.BLACK }}
											/>
										</RadioButton>
									))}
								</RadioForm>
							</View>

							<Text style={{ fontSize: 16, fontWeight: 'bold' }}>Note</Text>
							<View>
								<Input
									containerStyle={{ paddingHorizontal: 0 }}
									style={styles.input}
									onChangeText={handleChange('note')}
									onBlur={handleBlur('note')}
									placeholder="Écrire une note, un commentaire"
								/>
							</View>
							<Text style={{ fontSize: 16, fontWeight: 'bold' }}>Période</Text>
							<View style={styles.row}>
								<Icon
									name="calendar-alt"
									color={color.COLORS.PRIMARY}
									size={24}
									type="font-awesome-5"
								/>
								{Platform.OS === 'android' ? (
									<Pressable onPress={showDatepickerStart}>
										<Text style={styles.inputDate}>
											{formatDisplay(startDate, true)}
										</Text>
									</Pressable>
								) : null}
								{showStart && (
									<DateTimePicker
										testID="dateTimePickerStart"
										value={startDate}
										locale="fr-FR"
										mode="date"
										display="default"
										onChange={onChangeStartDate}
										minimumDate={today}
									/>
								)}

								<Icon
									name="arrow-alt-circle-right"
									color={color.COLORS.PRIMARY}
									size={24}
									type="font-awesome-5"
								/>
								{Platform.OS === 'android' ? (
									<Pressable onPress={showDatepickerEnd}>
										<Text style={styles.inputDate}>
											{formatDisplay(endDate, true)}
										</Text>
									</Pressable>
								) : null}

								{showEnd && (
									<DateTimePicker
										testID="dateTimePickerEnd"
										value={endDate}
										mode="date"
										locale="fr-FR"
										display="default"
										onChange={onChangeEndDate}
										minimumDate={tomorrow}
									/>
								)}
							</View>
							<Button
								onPress={async () => {
									values.endDate = await formatAPI(endDate);
									values.startDate = await formatAPI(startDate);
									handleSubmit();
								}}
								title="Valider"
								buttonStyle={loading ? '' : screen.button}
								loading={loading ? true : false}
								type={loading ? 'clear' : 'solid'}
							/>
						</View>
					)}
				</Formik>
			</Card>
			{showConfirm && (
				<Pressable
					onPress={() => setShowConfirm(false)}
					style={{ opacity: showConfirm ? 100 : 0 }}
				>
					<Card>
						<ConfirmAddHoliday />
					</Card>
				</Pressable>
			)}
		</View>
	);
};

const styles = StyleSheet.create({
	inputDate: {
		fontSize: 16,
		paddingVertical: 6,
		paddingHorizontal: 8,
		borderRadius: 6,
		backgroundColor: color.COLORS.LIGHTGREY,
		// borderBottomColor: "gray",
		// borderBottomWidth: 1,
		// paddingHorizontal: 5,
		// borderStyle: "solid",
		// alignSelf: "center",
		// marginTop: 7,
	},
	row: {
		paddingVertical: 20,
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		gap: 6,
	},
});
