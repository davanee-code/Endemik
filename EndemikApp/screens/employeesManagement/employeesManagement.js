import React, { useContext, useEffect, useState, useCallback, useMemo } from "react";
import { Text, View, ScrollView, Pressable } from "react-native";
import { HeaderCustom, ListEmployees, Card, AddEmployee } from "../../components/";
import { Icon, Overlay, Tooltip } from "react-native-elements";
import color from "../../constants/color";
import { screen } from "../../styles/screen";
import { getEmployeeApi } from "../../requestApi";
import { AuthContext } from "../../context/AuthContext";
import { sortJson } from "../../function";

export const EmployeesManagement = ({ navigation }) => {
	const { token } = useContext(AuthContext);
	const [overlayAdd, setOverlayAdd] = useState(false);
	const [employees, setEmployees] = useState([]);
	const [loading, setLoading] = useState(true);
	const [employeesSort, setEmployeesSort] = useState("A-Z");

	const displayEmployees = useCallback(async () => {
		if (!token) {
			setEmployees([]);
			setLoading(false);
			return;
		}

		setLoading(true);
		try {
			const result = await getEmployeeApi(token, true);
			setEmployees(Array.isArray(result) ? result : []);
		} catch (error) {
			console.error("Impossible de charger les employés", error);
			setEmployees([]);
		} finally {
			setLoading(false);
		}
	}, [token]);

	useEffect(() => {
		displayEmployees();
	}, [displayEmployees]);

	const sortedEmployees = useMemo(
		() => sortJson([...employees], "lastName", employeesSort),
		[employees, employeesSort]
	);

	const toggleOverlayAdd = () => {
		setOverlayAdd((isVisible) => !isVisible);
		if (overlayAdd) {
			displayEmployees();
		}
	};

	return (
		<View style={{ flex: 1 }}>
			<HeaderCustom title="Gestion des utilisateurs" navigation={navigation} />
			<View style={{ flex: 1, paddingTop: 40, paddingHorizontal: 20, gap: 40 }}>
				<View
					style={{
						display: "flex",
						flexDirection: "row",
						alignItems: "center",
						justifyContent: "space-between",
					}}
				>
					<Text style={[screen.h2]}>Liste des utilisateurs</Text>
					<View
						style={{
							flexDirection: "row",
						}}
					>
						<Icon
							raised
							reverse
							name="user-plus"
							size={14}
							type="font-awesome"
							color={color.COLORS.PRIMARY}
							onPress={toggleOverlayAdd}
						/>
						<Tooltip
							width={220}
							height={96}
							backgroundColor={color.COLORS.WHITE}
							popover={
								<View style={{ flex: 1, justifyContent: "space-around" }}>
									<Pressable onPress={() => setEmployeesSort("A-Z")}>
										<Text
											style={{
												fontWeight: employeesSort === "A-Z" ? "bold" : "normal",
												color: color.COLORS.BLACK,
											}}
										>
											Ordre croissant (A-Z)
										</Text>
									</Pressable>
									<Pressable onPress={() => setEmployeesSort("Z-A")}>
										<Text
											style={{
												fontWeight: employeesSort === "Z-A" ? "bold" : "normal",
												color: color.COLORS.BLACK,
											}}
										>
											Ordre décroissant (Z-A)
										</Text>
									</Pressable>
								</View>
							}
						>
							<Icon
								reverse
								name="sliders-h"
								size={14}
								type="font-awesome-5"
								accessibilityLabel="Ouvrir les options de tri"
								color={color.COLORS.PRIMARY}
							/>
						</Tooltip>
					</View>
				</View>
				<ListEmployees employees={sortedEmployees} loading={loading} onRefresh={displayEmployees} />
				<Overlay
					overlayStyle={screen.overlay}
					isVisible={overlayAdd}
					onBackdropPress={toggleOverlayAdd}
				>
					<ScrollView>
						<AddEmployee toggleOverlayAdd={toggleOverlayAdd} />
					</ScrollView>
				</Overlay>
			</View>
		</View>
	);
};
