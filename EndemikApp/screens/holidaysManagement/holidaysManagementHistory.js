import React from "react";
import { Text, View } from "react-native";
import { HeaderCustom, ListHolidays, Card } from "../../components";
import { screen } from "../../styles";
import { AuthContext } from "../../context/AuthContext";

export const holidaysManagementHistory = ({ navigation }) => {
	const { user, token } = React.useContext(AuthContext);

	return (
		<View style={{ flex: 1 }}>
			<HeaderCustom title="Gestion des congés" navigation={navigation} />
			<View
				style={{ flex: 1, paddingVertical: 40, paddingHorizontal: 20, gap: 40 }}
			>
				<Card>
					<View style={{ flexDirection: "row", alignItems: "center" }}>
						<Text style={screen.h2}>Liste des congés :</Text>
					</View>
					<ListHolidays
						token={token}
						status={
							user.isManager
								? ["prévalidé", "validé", "refusé", "annulé"]
								: ["validé", "refusé", "annulé"]
						}
						gestionRole={user.isManager ? "manager" : user.id_role.name}
						noTouch={true}
					/>
				</Card>
			</View>
		</View>
	);
};
