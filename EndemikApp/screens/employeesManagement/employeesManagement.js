import React from "react";
import { Text, View, ScrollView } from "react-native";
import {
	HeaderCustom,
	ListEmployees,
	Card,
	AddEmployee,
} from "../../components/";
import { Icon, Overlay } from "react-native-elements";
import color from "../../constants/color";
import { screen } from "../../styles/screen";

export const EmployeesManagement = ({ navigation }) => {
	const [overlayAdd, setOverlayAdd] = React.useState(false);

	const toggleOverlayAdd = () => {
		setOverlayAdd(!overlayAdd);
	};

	return (
		<View style={{ flex: 1 }}>
			<HeaderCustom title="Gestion des utilisateurs" navigation={navigation} />
			<View
				style={{ flex: 1, paddingVertical: 40, paddingHorizontal: 20, gap: 40 }}
			>
				<Card>
					<View
						style={{
							flexDirection: "row",
							alignItems: "center",
							justifyContent: "space-between",
						}}
					>
						<Text style={[screen.h2]}>Liste des utilisateurs :</Text>
						<Icon
							raised
							reverse
							name="user-plus"
							size={16}
							type="font-awesome"
							color={color.COLORS.PRIMARY}
							onPress={toggleOverlayAdd}
						/>
					</View>
					<ListEmployees />
					<Overlay
						overlayStyle={screen.overlay}
						isVisible={overlayAdd}
						onBackdropPress={toggleOverlayAdd}
					>
						<ScrollView>
							<AddEmployee toggleOverlayAdd={toggleOverlayAdd} />
						</ScrollView>
					</Overlay>
				</Card>
			</View>
		</View>
	);
};
