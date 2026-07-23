import React, { useContext } from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";
import { AuthContext } from "../context/AuthContext";
import {
	Dashbord,
	TabsHolidaysManagement,
	Login,
	ProfileScreen,
	EmployeesManagement,
	DrawerContent,
	ServicesManagement,
	TabsHolidaysContent,
	SettingsScreen,
} from "../screens/";

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

function RootNavigation() {
	const { token } = useContext(AuthContext);
	return (
		<NavigationContainer>
			{!token ? (
				<Stack.Navigator screenOptions={{ headerShown: false }}>
					<Stack.Screen name="login" component={Login} header="" />
				</Stack.Navigator>
			) : (
				<Drawer.Navigator
					drawerType="slide"
					drawerStyle={{
						width: "100%",
					}}
					overlayColor={0}
					initialRouteName="dashbord"
					screenOptions={{ headerShown: false }}
					drawerContent={(props) => <DrawerContent {...props} />}
				>
					<Drawer.Screen name="dashbord" component={Dashbord} />
					<Drawer.Screen
						name="TabsHolidaysManagement"
						component={TabsHolidaysManagement}
					/>
					<Drawer.Screen
						name="TabsHolidaysContent"
						component={TabsHolidaysContent}
					/>
					<Drawer.Screen name="profil" component={ProfileScreen} />
					<Drawer.Screen
						name="employeesManagement"
						component={EmployeesManagement}
					/>
					<Drawer.Screen name="settings" component={SettingsScreen} />
					<Drawer.Screen
						name="servicesManagement"
						component={ServicesManagement}
					/>
				</Drawer.Navigator>
			)}
		</NavigationContainer>
	);
}

export default RootNavigation;
