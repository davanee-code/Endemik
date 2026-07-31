import React, { useEffect, useContext, useMemo } from "react";
import { StyleSheet, View, FlatList, Text } from "react-native";
import { CardEmployee } from "./CardEmployee";
import { Icon, SearchBar, Tooltip } from "react-native-elements";
import { searchInJson, sortJson } from "../../function";
import { screen } from "../../styles/";
import DropDownPicker from "react-native-dropdown-picker";
import color from "../../constants/color";
import { getEmployeeApi } from "../../requestApi/";

export const ListEmployees = ({ employees, loading, onRefresh }) => {
	const [search, setSearch] = React.useState("");

	const employeesSearch = useMemo(() => {
		return searchInJson(employees, ["firstName", "lastName", "mail", "tel_nb"], search);
	}, [search, employees]);

	return (
		<>
			<SearchBar
				round
				lightTheme
				placeholder="Rechercher par nom, prénom, numéro de téléphone, email"
				onChangeText={setSearch}
				value={search}
				clearIcon={
					<Icon
						name="times"
						size={20}
						color="grey"
						onPress={() => setSearch("")}
						type="font-awesome-5"
					/>
				}
				inputContainerStyle={screen.searchBarInputContainerStyle}
				containerStyle={screen.searchBarContainerStyle}
			/>

			<FlatList
				data={employeesSearch}
				ListEmptyComponent={() =>
					loading ? null : (
						<View
							style={{
								flex: 1,
								justifyContent: "center",
								alignItems: "center",
							}}
						>
							<Text style={screen.info}>Aucun résultat</Text>
						</View>
					)
				}
				refreshing={loading}
				contentContainerStyle={{ flexGrow: 1, padding: 0, gap: 20, paddingVertical: 20 }}
				onRefresh={onRefresh}
				renderItem={({ item }) => <CardEmployee item={item} refreshEmployee={onRefresh} />}
				keyExtractor={(item) => item._id}
			/>
		</>
	);
};
