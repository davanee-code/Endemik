import { useContext, useMemo } from 'react';
import { Header, Icon, Avatar } from 'react-native-elements';
import { View } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import color from '../constants/color';

const API_HOST = process.env.EXPO_PUBLIC_API_HOST;

export const HeaderCustom = ({ navigation, title }) => {
	const { user, signOut } = useContext(AuthContext);

	const initials = useMemo(() => {
		const f = user?.firstName?.[0] ?? '';
		const l = user?.lastName?.[0] ?? '';
		return (f + l).toUpperCase() || '?';
	}, [user]);

	const avatarSource =
		user?.photo_url && API_HOST
			? { uri: `http://${API_HOST}/uploads/${user.photo_url}` }
			: undefined;

	return (
		<Header
			barStyle="light-content"
			placement="center"
			leftContainerStyle={{
				justifyContent: 'center',
			}}
			centerContainerStyle={{
				justifyContent: 'center',
			}}
			leftComponent={() => (
				<Icon
					name="bars"
					color="white"
					size={24}
					onPress={() => navigation.openDrawer()}
					type="font-awesome"
				/>
			)}
			centerComponent={{
				text: title,
				style: {
					color: '#fff',
					fontSize: 18,
				},
			}}
			containerStyle={{
				backgroundColor: color.COLORS.PRIMARY,
			}}
			rightComponent={
				<View
					style={{
						flexDirection: 'row',
						alignItems: 'center',
						width: '100%',
						justifyContent: 'space-between',
						paddingHorizontal: 6,
					}}
				>
					<Icon
						name="bell"
						color={color.COLORS.DEFAULT}
						size={24}
						type="font-awesome-5"
						// créer une route ver les notifications
						// onPress={() => navigation.openDrawer()}
					/>

					<Avatar
						size={30}
						rounded
						source={avatarSource}
						// source={{
						// 	uri: `http://${process.env.EXPO_PUBLIC_API_HOST}/uploads/${user?.photo_url}`,
						// }}
						title={initials}
						containerStyle={{ backgroundColor: color.COLORS.GREY }}
						onPress={() => navigation.navigate('profil')}
					/>
				</View>
			}
		/>
	);
};
