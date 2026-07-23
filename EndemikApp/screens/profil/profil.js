import React, { useEffect, useContext } from "react";
import { View, ScrollView } from "react-native";
import { HeaderCustom, Card, Profil } from "../../components/";
import { AuthContext } from "../../context/AuthContext";
import { getAllTitleEmployee } from "../../requestApi";

export const ProfileScreen = ({ navigation }) => {
	const { token } = useContext(AuthContext);
	const [resultGetTitles, setResultGetTitles] = React.useState();

	useEffect(() => {
		const getAllTitle = async () => {
			await getAllTitleEmployee(token).then((result) => {
				setResultGetTitles(result);
			});
		};

		getAllTitle();
	}, [token]);

	return (
		<View style={{ flex: 1 }}>
			<HeaderCustom title="Mon profil" navigation={navigation} />
			<View
				style={{ flex: 1, paddingVertical: 40, paddingHorizontal: 20, gap: 40 }}
			>
				<Card>
					<ScrollView
						indicatorStyle="default"
						showsVerticalScrollIndicator={false}
						// contentContainerStyle={{ paddingVertical: 0, paddingHorizontal: 0 }}
					>
						{resultGetTitles && <Profil allTitles={resultGetTitles} />}
					</ScrollView>
				</Card>
			</View>
		</View>
	);
};
