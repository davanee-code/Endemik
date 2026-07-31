import React, { useMemo } from "react";
import { Text, View, FlatList, Platform } from "react-native";
import { CardService } from "./CardService";
import { SearchBar, Icon } from "react-native-elements";
import { searchInJson } from "../../function";
import { screen } from "../../styles/";

export const ListServices = ({ services, loading, onRefresh }) => {
	const [search, setSearch] = React.useState("");

	const servicesSearch = useMemo(() => {
		return searchInJson(services, ["name", "id_manager.firstName"], search);
	}, [search, services]);

	return (
		<>
			<SearchBar
				round
				lightTheme
				placeholder="Rechercher un service"
				onChangeText={setSearch}
				value={search}
				inputContainerStyle={screen.searchBarInputContainerStyle}
				containerStyle={screen.searchBarContainerStyle}
				clearIcon={
					<Icon
						name="times"
						size={20}
						color="grey"
						onPress={() => setSearch("")}
						type="font-awesome-5"
					/>
				}
			/>

			<FlatList
				data={servicesSearch}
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
				onRefresh={onRefresh}
				renderItem={({ item }) => <CardService item={item} refreshService={onRefresh} />}
				keyExtractor={(item) => item._id}
				contentContainerStyle={{ flexGrow: 1, padding: 0, gap: 20, paddingVertical: 20 }}
			/>
		</>
	);
};
