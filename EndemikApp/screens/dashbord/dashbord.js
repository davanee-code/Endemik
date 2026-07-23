import React, { useState, useContext, useEffect } from 'react';
import { Text, View } from 'react-native';
import { Icon } from 'react-native-elements';
import { HeaderCustom, ListHolidays } from '../../components/';
import { Card } from '../../components/Card';
import { getHolidaysByUserApi } from '../../requestApi/';
import { AuthContext } from '../../context/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import { FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';

export const Dashbord = ({ navigation }) => {
	const { user, token } = useContext(AuthContext);
	const [hollidayWaiting, setHollidayWaiting] = useState();
	const [hollidayAccept, setHollidayAccept] = useState();

	useEffect(() => {
		const Pendingholliday = async () => {
			await getHolidaysByUserApi(token, user._id, [
				'en attente',
				'prévalidé',
			]).then((result) => setHollidayWaiting(result.length));

			await getHolidaysByUserApi(token, user._id, ['validé']).then((result) =>
				setHollidayAccept(result.length),
			);
		};
		Pendingholliday();
	}, [token]);

	return (
		<View style={{ flex: 1 }}>
			<HeaderCustom title="Endemik'" navigation={navigation} />
			<View
				style={{ flex: 1, paddingVertical: 40, paddingHorizontal: 20, gap: 40 }}
			>
				<View
					style={{
						flexDirection: 'row',
						gap: 20,
					}}
				>
					<Card>
						<Text style={{ fontSize: 12, textAlign: 'center', height: 30 }}>
							Demande de congés en attente
						</Text>
						<View
							style={{
								flexDirection: 'row',
								alignItems: 'center',
								justifyContent: 'center',
								gap: 10,
							}}
						>
							<Text style={{ fontSize: 50 }}>{hollidayWaiting}</Text>
							<View
								style={{
									backgroundColor: 'orange',
									borderRadius: 60,
									paddingHorizontal: 16,
									paddingVertical: 13,
								}}
							>
								<Icon
									name="hourglass-half"
									color="white"
									size={26}
									type="font-awesome-5"
								/>
							</View>
						</View>
					</Card>
					<Card>
						<Text style={{ fontSize: 11, textAlign: 'center', height: 30 }}>
							Demande de congés traitées
						</Text>
						<View
							style={{
								flexDirection: 'row',
								alignItems: 'center',
								gap: 10,
								justifyContent: 'center',
							}}
						>
							<Text style={{ fontSize: 50 }}>{hollidayAccept}</Text>
							<View
								style={{
									backgroundColor: 'limegreen',
									borderRadius: 60,
									paddingHorizontal: 12,
									paddingVertical: 12,
								}}
							>
								<Icon
									name="check"
									color="white"
									size={26}
									type="font-awesome-5"
								/>
							</View>
						</View>
					</Card>
				</View>
				<View style={{ flex: 1 }}>
					<Card>
						<ListHolidays
							third={true}
							token={token}
							user={user}
							noTouch={true}
							status={['en attente', 'prévalidé', 'annulé', 'validé', 'refusé']}
						/>
					</Card>
				</View>
			</View>
		</View>
	);
};
