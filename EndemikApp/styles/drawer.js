import { StyleSheet } from "react-native";
import color from "../constants/color";

export const drawer = StyleSheet.create({
	drawerContent: {
		flex: 1,
	},
	title: {
		flex: 8,
		fontSize: 20,
		fontWeight: "bold",
		textAlign: "center",
		color: color.COLORS.DEFAULT,
	},
	row: {
		paddingVertical: 20,
		flexDirection: "row",
		display: "flex",
		alignItems: "center",
		paddingHorizontal: 10,
	},
	labelStyle: {
		fontSize: 16,
		fontWeight: "bold",
		color: color.COLORS.DEFAULT,
	},
	content: {
		// width: 40,
		// gap: 20,
		// flexDirection: "row",
		// alignItems: "center",
	},
});
