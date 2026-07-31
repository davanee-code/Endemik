import React, { useCallback, useContext, useEffect, useMemo } from "react";
import { Pressable, Text, View } from "react-native";
import { HeaderCustom, ListServices, Card, AddService } from "../../components/";
import { Icon, Overlay, Tooltip } from "react-native-elements";
import { screen } from "../../styles/";
import color from "../../constants/color";
import { AuthContext } from "../../context/AuthContext";
import { sortJson } from "../../function";
import { getServiceApi } from "../../requestApi/";

export const ServicesManagement = ({ navigation }) => {
	const { token } = useContext(AuthContext);
	const [overlayAdd, setOverlayAdd] = React.useState(false);
	const [services, setServices] = React.useState([]);
	const [loading, setLoading] = React.useState(true);
	const [servicesSort, setServicesSort] = React.useState("A-Z");

	const displayServices = useCallback(async () => {
		if (!token) {
			setServices([]);
			setLoading(false);
			return;
		}

		setLoading(true);
		try {
			const result = await getServiceApi(token, true);
			setServices(Array.isArray(result) ? result : []);
		} catch (error) {
			console.error("Impossible de charger les services", error);
			setServices([]);
		} finally {
			setLoading(false);
		}
	}, [token]);

	useEffect(() => {
		displayServices();
	}, [displayServices]);

	const sortedServices = useMemo(
		() => sortJson([...services], "name", servicesSort),
		[services, servicesSort]
	);

	const toggleOverlayAdd = () => {
		setOverlayAdd((isVisible) => !isVisible);
		if (overlayAdd) {
			displayServices();
		}
	};

	return (
		<View style={{ flex: 1 }}>
			<HeaderCustom title="Gestion des services" navigation={navigation} />
			<View style={{ flex: 1, paddingTop: 40, paddingHorizontal: 20, gap: 40 }}>
				<View
					style={{
						display: "flex",
						flexDirection: "row",
						justifyContent: "space-between",
						alignItems: "center",
					}}
				>
					<Text style={[screen.h2]}>Liste des services</Text>
					<View
						style={{
							flexDirection: "row",
						}}
					>
						<Icon
							raised
							reverse
							name="plus"
							size={14}
							type="font-awesome"
							accessibilityLabel="Ajouter un service"
							color={color.COLORS.PRIMARY}
							onPress={toggleOverlayAdd}
						/>
						<Tooltip
							width={220}
							height={96}
							backgroundColor={color.COLORS.WHITE}
							popover={
								<View style={{ flex: 1, justifyContent: "space-around" }}>
									<Pressable onPress={() => setServicesSort("A-Z")}>
										<Text
											style={{
												fontWeight: servicesSort === "A-Z" ? "bold" : "normal",
												color: color.COLORS.BLACK,
											}}
										>
											Ordre croissant (A-Z)
										</Text>
									</Pressable>
									<Pressable onPress={() => setServicesSort("Z-A")}>
										<Text
											style={{
												fontWeight: servicesSort === "Z-A" ? "bold" : "normal",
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
				<ListServices services={sortedServices} loading={loading} onRefresh={displayServices} />

				<Overlay
					isVisible={overlayAdd}
					onBackdropPress={toggleOverlayAdd}
					overlayStyle={screen.overlay}
				>
					<AddService toggleOverlayAdd={toggleOverlayAdd} />
				</Overlay>
			</View>
		</View>
	);
};
