import { View, Text, Pressable } from 'react-native';
import { DrawerItem, DrawerContentScrollView } from '@react-navigation/drawer';
import { FontAwesome5 } from '@expo/vector-icons';
import { drawer } from '../styles/';
import color from '../constants/color';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Icon } from 'react-native-elements';

export function DrawerContent(props) {
	const { signOut, user } = useContext(AuthContext);
	return (
		<View style={{ flex: 1, backgroundColor: color.COLORS.PRIMARY }}>
			<DrawerContentScrollView {...props}>
				<View style={drawer.drawerContent}>
					<View style={drawer.row}>
						<Text style={drawer.title}>MENU</Text>
						<Pressable
							onPress={() => props.navigation.closeDrawer()}
							accessibilityRole="button"
							accessibilityLabel="Fermer le menu"
							hitSlop={10}
						>
							<Icon
								name="times"
								size={26}
								color={color.COLORS.DEFAULT}
								type="font-awesome-5"
							/>
						</Pressable>
					</View>
					<DrawerItem
						icon={() => (
							<Icon
								name="chart-line"
								color={color.COLORS.DEFAULT}
								size={24}
								type="font-awesome-5"
							/>
						)}
						label="Tableau de bord"
						onPress={() => {
							props.navigation.navigate('dashbord');
						}}
						labelStyle={drawer.labelStyle}
					/>
					<DrawerItem
						icon={() => (
							<Icon
								name="calendar-plus"
								color={color.COLORS.DEFAULT}
								size={24}
								type="font-awesome-5"
							/>
						)}
						label="Demandes de congés"
						onPress={() => {
							props.navigation.navigate('TabsHolidaysContent');
						}}
						labelStyle={drawer.labelStyle}
					/>

					{user.isManager ? (
						<>
							<DrawerItem
								icon={() => (
									<Icon
										name="calendar-day"
										color={color.COLORS.DEFAULT}
										size={24}
										type="font-awesome-5"
									/>
								)}
								label="Gestion des congés"
								onPress={() => {
									props.navigation.navigate('TabsHolidaysManagement');
								}}
								labelStyle={drawer.labelStyle}
							/>
							<DrawerItem
								icon={() => (
									<Icon
										name="users-cog"
										color={color.COLORS.DEFAULT}
										size={24}
										type="font-awesome-5"
									/>
								)}
								label="Gestion des utilisateurs"
								onPress={() => {
									props.navigation.navigate('employeesManagement');
								}}
								labelStyle={drawer.labelStyle}
							/>
							<DrawerItem
								icon={() => (
									<Icon
										name="cogs"
										color={color.COLORS.DEFAULT}
										size={24}
										type="font-awesome-5"
									/>
								)}
								label="Gestion des services"
								onPress={() => {
									props.navigation.navigate('servicesManagement');
								}}
								labelStyle={drawer.labelStyle}
							/>
						</>
					) : null}
					{/* <DrawerItem
						label="Mes documents"
						labelStyle={drawer.labelStyle}
						icon={() => (
							<Icon
								name="folder-open"
								type="font-awesome-5"
								color={color.COLORS.DEFAULT}
								iconStyle={drawer.icon}
							/>
						)}
					/> */}

					<DrawerItem
						icon={() => (
							<Icon
								name="cog"
								color={color.COLORS.DEFAULT}
								size={24}
								type="font-awesome-5"
							/>
						)}
						label="Paramètres"
						onPress={() => {
							props.navigation.navigate('settings');
						}}
						labelStyle={drawer.labelStyle}
						iconStyle
						style={drawer.content}
					/>

					<DrawerItem
						label="Se déconnecter"
						icon={() => (
							<Icon
								name="door-open"
								color={color.COLORS.DEFAULT}
								size={24}
								type="font-awesome-5"
							/>
						)}
						onPress={signOut}
						labelStyle={drawer.labelStyle}
					/>
				</View>
			</DrawerContentScrollView>
		</View>
	);
}
