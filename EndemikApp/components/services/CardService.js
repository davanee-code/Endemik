import React, { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Avatar, Icon, Overlay } from "react-native-elements";
import color from "../../constants/color";
import { Pressable } from "react-native";
import { screen } from "../../styles/";
import { ValideRefuseService } from "./ValideRefuseService";
import { EditService } from "./EditService";
import { getEmployeeApi } from "../../requestApi/";
import { AuthContext } from "../../context/AuthContext";

export const CardService = ({ item, refreshService }) => {
	const { token } = useContext(AuthContext);
	const [overlayDelete, setOverlayDelete] = React.useState(false);
	const [overlayEdit, setOverlayEdit] = React.useState(false);
	const [resultGetEmployees, setResultGetEmployees] = React.useState([]);

	const toggleOverlayDelete = () => {
		setOverlayDelete(!overlayDelete);
		refreshService();
	};

	const toggleOverlayEdit = async () => {
		await getAllEmployee();
		setOverlayEdit(!overlayEdit);
		refreshService();
	};

	const getAllEmployee = async () => {
		await getEmployeeApi(token, true).then((result) => {
			let array = [];
			result.forEach((elem) => {
				array.push({
					label: `${elem.firstName} ${elem.lastName}`,
					value: elem._id,
				});
			});
			setResultGetEmployees(array);
		});
	};

	return (
		<View style={styles.container}>
			<View style={styles.card}>
				<View style={styles.cardTitle}>
					<Text style={styles.service}>{item.name}</Text>
					<Text>{item.site}</Text>
				</View>
				<Text>Responsable : </Text>
				<View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
					<Avatar
						rounded
						source={{
							uri: `http://${process.env.EXPO_PUBLIC_API_HOST}/uploads/${item.id_manager.photo_url}`,
						}}
						size="medium"
						title={item.id_manager.firstName[0] + item.id_manager.lastName[0]}
					/>
					<View
						style={{
							flexDirection: "row",
							flex: 1,
							gap: 10,
						}}
					>
						<Text style={{ textTransform: "capitalize" }}>{item.id_manager.firstName}</Text>
						<Text style={{ textTransform: "uppercase", flex: 1 }}>{item.id_manager.lastName}</Text>
					</View>
				</View>
				<Text>Nombre de collaborateurs : </Text>
			</View>
			<View style={styles.cardButton}>
				<Pressable style={{ flex: 0.5 }} onPress={toggleOverlayEdit}>
					<Icon name="edit" type="font-awesome-5" color={color.COLORS.GREY} />
				</Pressable>
				<Pressable style={{ flex: 0.5 }} onPress={toggleOverlayDelete}>
					<Icon name="trash" type="font-awesome-5" color={color.COLORS.GREY} />
				</Pressable>
			</View>

			<Overlay
				isVisible={overlayEdit}
				onBackdropPress={toggleOverlayEdit}
				overlayStyle={screen.overlay}
			>
				<EditService
					toggleOverlayEdit={toggleOverlayEdit}
					service={item}
					allEmployee={resultGetEmployees}
				/>
			</Overlay>

			<Overlay
				isVisible={overlayDelete}
				onBackdropPress={toggleOverlayDelete}
				overlayStyle={screen.overlay}
			>
				<ValideRefuseService
					itemId={item._id}
					text={"Voulez-vous supprimer ce service ?"}
					toggleOverlay={toggleOverlayDelete}
				/>
			</Overlay>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		backgroundColor: color.COLORS.DEFAULT,
		borderRadius: 20,
		borderColor: color.COLORS.GREY,
		borderWidth: 1,
		flex: 1,
	},
	card: {
		paddingVertical: 10,
		paddingHorizontal: 18,
		gap: 10,
	},
	cardButton: {
		flexDirection: "row",
		alignItems: "center",
		flex: 1,
		justifyContent: "space-between",
		borderTopWidth: 1,
		paddingVertical: 8,
		borderColor: color.COLORS.GREY,
	},
	cardTitle: {
		flexDirection: "row",
		justifyContent: "space-between",
	},
	service: {
		textTransform: "uppercase",
		fontWeight: "bold",
	},
});
