import React, { useEffect, useContext, useState } from 'react';
import { Text, View, Image, StatusBar, ImageBackground } from 'react-native';
import color from '../../constants/color';
import { login as loginStyle } from '../../styles/';
import { AuthContext } from '../../context/AuthContext';
import { Button, Input, Icon, Overlay } from 'react-native-elements';
import { Formik } from 'formik';
import * as Yup from 'yup';
import {
	FontAwesome5,
	Ionicons,
	MaterialCommunityIcons,
} from '@expo/vector-icons';

const SignupSchema = Yup.object().shape({
	email: Yup.string().email().required('Champ obligatoire'),
	password: Yup.string().required('Champ obligatoire'),
});

const ForgotPasswordSchema = Yup.object().shape({
	email: Yup.string().email().required('Champ obligatoire'),
});

export const Login = ({ navigation }) => {
	const { signIn } = useContext(AuthContext);
	const { error } = useContext(AuthContext);
	const [loading, setLoading] = React.useState(false);
	const [overlay, setOverlay] = React.useState(false);
	const [showPassword, setShowPassord] = useState(false);
	const [resultForgotPassword, setResultForgotPassword] = React.useState([]);

	const toggleOverlay = () => setOverlay(!overlay);
	const displayPassword = () => setShowPassord((prev) => !prev);
	const forgotPassword = async (email) => {
		if (!loading) {
			setLoading(true);
			var requestOptions = {
				method: 'GET',
				redirect: 'follow',
			};

			fetch(
				`http://${process.env.EXPO_PUBLIC_API_HOST}/api/employees/forgotPassword/${email}`,
				requestOptions,
			)
				.then((response) => response.text())
				.then((result) => {
					setResultForgotPassword(result);
				})
				.catch((error) => console.log('error', error));
		}
	};

	useEffect(() => {
		setLoading(false);
	}, [error]);

	useEffect(() => {
		setLoading(false);
		setOverlay(false);
	}, [resultForgotPassword]);

	return (
		<View style={loginStyle.container}>
			<StatusBar animated={true} backgroundColor={color.COLORS.PRIMARY} />
			<ImageBackground
				source={require('../../assets/background-login.png')}
				style={loginStyle.image}
				resizeMode="cover"
			>
				<View
					style={{
						alignItems: 'center',
						paddingVertical: 50,
					}}
				>
					<Image
						style={{ width: 300, height: 100, margin: 0 }}
						source={require('../../assets/logo-endemik.png')}
					></Image>
				</View>
				<Text style={loginStyle.title}>Connexion</Text>
				<View style={loginStyle.card}>
					<Formik
						initialValues={{
							// email: 'duygu.sonmez@hotmail.fr',
							email: 'nicolas.strady@hotmail.fr',
							password: 'Password123!',
						}}
						validationSchema={SignupSchema}
						onSubmit={(values) => {
							signIn(values);
							setLoading(true);
						}}
					>
						{({ handleChange, handleBlur, handleSubmit, values, errors }) => (
							<View>
								{error && (
									<Text style={loginStyle.error}>Identifiants incorrects</Text>
								)}
								<Input
									onChangeText={handleChange('email')}
									onBlur={handleBlur('email')}
									value={values.email}
									errorMessage={errors.email}
									placeholder="Email"
									leftIcon={
										<Icon
											name="envelope"
											color={color.COLORS.GREY}
											size={20}
											type="font-awesome-5"
										/>
									}
								/>
								<Input
									onChangeText={handleChange('password')}
									onBlur={handleBlur('password')}
									value={values.password}
									errorMessage={errors.password}
									placeholder="Mot de passe"
									autoCapitalize="none"
									secureTextEntry={!showPassword}
									leftIcon={
										<Icon
											name="lock-outline"
											size={22}
											color={color.COLORS.GREY}
											type="ionicons"
										/>
									}
									rightIcon={
										<Icon
											name={showPassword ? 'eye' : 'eye-slash'}
											size={20}
											color={color.COLORS.GREY}
											onPress={displayPassword}
											padding={6}
											type="font-awesome-5"
										/>
									}
								/>
								<Text onPress={toggleOverlay} style={loginStyle.mdp}>
									Mot de passe oublié ?
								</Text>
								<Button
									onPress={handleSubmit}
									title="Se connecter"
									style={{ alignSelf: 'center' }}
									buttonStyle={loading ? '' : loginStyle.button}
									loading={loading ? true : false}
									type={loading ? 'clear' : 'solid'}
								/>
							</View>
						)}
					</Formik>
				</View>
				<View style={{ flex: 3 }}></View>
				<Overlay
					isVisible={overlay}
					onBackdropPress={toggleOverlay}
					overlayStyle={loginStyle.overlay}
				>
					<Text style={loginStyle.h1}>
						Demande de réinitialisation de mot de passe
					</Text>

					<Formik
						initialValues={{
							// email: "duygu.sonmez@hotmail.fr",
							email: 'nicolas.strady@hotmail.fr',
						}}
						validationSchema={ForgotPasswordSchema}
						onSubmit={(values) => {
							setResultForgotPassword([]);
							forgotPassword(values.email);
						}}
					>
						{({ handleChange, handleBlur, handleSubmit, values, errors }) => (
							<View>
								{error && (
									<Text style={loginStyle.error}>Identifiant incorrecte</Text>
								)}
								<Input
									onChangeText={handleChange('email')}
									onBlur={handleBlur('email')}
									value={values.email}
									errorMessage={errors.email}
									placeholder="Email"
									leftIcon={
										<Icon
											name="envelope"
											color={color.COLORS.GREY}
											size={20}
											type="font-awesome-5"
										/>
									}
								/>
								<View
									style={{
										flexDirection: 'row',
										width: '100%',
										justifyContent: 'space-around',
									}}
								>
									<Button
										onPress={toggleOverlay}
										title="Annuler"
										buttonStyle={loginStyle.buttonAnnuler}
									/>
									<Button
										onPress={handleSubmit}
										title="Valider"
										buttonStyle={loading ? '' : loginStyle.button}
										loading={loading ? true : false}
										type={loading ? 'clear' : 'solid'}
									/>
								</View>
							</View>
						)}
					</Formik>
				</Overlay>
			</ImageBackground>
		</View>
	);
};
