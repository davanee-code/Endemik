import React from "react";
import { StyleSheet, View } from "react-native";
import color from "../constants/color";

export const Card = ({ children }) => {
	return <View style={styles.card}>{children}</View>;
};

const styles = StyleSheet.create({
	card: {
		// marginVertical: 10,
		// marginHorizontal: 10,
		// paddingVertical: 20,
		// paddingHorizontal: 40,
		flex: 1,
		// marginTop: 15,
		backgroundColor: color.COLORS.WHITE,
		// width: "auto",
		borderRadius: 15,
		gap: 6,
		padding: 20,
		// alignSelf: "stretch",
	},
});
