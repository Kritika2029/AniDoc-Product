import { View, Text, StyleSheet, TouchableOpacity, ToastAndroid, Pressable } from 'react-native';
import React, { useEffect } from 'react';
import { useNavigation, useRouter } from 'expo-router';
import AntDesign from '@expo/vector-icons/AntDesign';
import Ionicons from '@expo/vector-icons/Ionicons';
import { auth } from '@/configs/FirebaseConfig';
import { signOut } from 'firebase/auth';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';


export default function Account() {
	const router = useRouter();
	const navigation = useNavigation();

	useEffect(() => {
		navigation.setOptions({
			headerShown: true,
			headerTransparent: true,
			headerTitle: 'Account Info',
			headerTitleStyle: {
				fontFamily: 'Gilroy-Medium',
			},
		});
	}, [navigation]);

	const handleLogout = async () => {
		try {
			await signOut(auth);
			console.log('User signed out successfully');
			router.replace('/');
		} catch (error) {
			console.error('Logout Error:', error.message);
		}
	};

	const showToast = (text) => {
		ToastAndroid.show(text, ToastAndroid.LONG);
	};

	return (
		<View style={styles.mainContainer}>
			<View style={styles.innerContainer}>
				{/* ✅ Fixed Navigation Path */}
				<Pressable
					style={styles.container}
					onPress={() => router.push('../components/info/mydetails')} // ✅ Correct path
				>
					<View style={styles.icons}>
						<AntDesign name="idcard" size={25} color="black" />
						<Text style={styles.words}>My Details</Text>
					</View>
					<AntDesign name="right" size={18} color="black" />
				</Pressable>

				{/* <Pressable
									style={styles.container}
									onPress={() => router.push('../components/info/orders')} // ✅ Correct path
								>
									<View style={styles.icons}>
									<FontAwesome5 name="history" size={24} color="black" />
										<Text style={styles.words}>Order History</Text>
									</View>
									<AntDesign name="right" size={18} color="black" />
								</Pressable> */}

				<TouchableOpacity
					style={styles.container}
					onPress={() => {
						showToast('Help Coming Soon');
					}}
				>
					<View style={styles.icons}>
						<Ionicons name="help-circle-outline" size={25} color="black" />
						<Text style={styles.words}>Help</Text>
					</View>
					<AntDesign name="right" size={18} color="black" />
				</TouchableOpacity>

				<TouchableOpacity
					style={styles.container}
					onPress={() => {
						showToast('About Coming Soon');
					}}
				>
					<View style={styles.icons}>
						<AntDesign name="exclamationcircleo" size={20} color="black" />
						<Text style={styles.words}>About</Text>
					</View>
					<AntDesign name="right" size={18} color="black" />
				</TouchableOpacity>

				<TouchableOpacity style={styles.button} onPress={handleLogout}>
					<Text style={styles.logoutText}>Log Out</Text>
				</TouchableOpacity>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	mainContainer: {
		padding: 20,
		backgroundColor: '#ffffff',
		height: '100%',
	},
	innerContainer: {
		padding: 25,
		paddingTop: 75,
		backgroundColor: '#ffffff',
		height: '100%',
		gap: 18,
	},
	container: {
		display: 'flex',
		flexDirection: 'row',
		height: '10%',
		borderWidth: 1,
		borderColor: '#53B175',
		borderRadius: 10,
		padding: 15,
		justifyContent: 'space-between',
	},
	words: {
		fontSize: 18,
		fontFamily: 'Gilroy-Bold',
	},
	icons: {
		display: 'flex',
		flexDirection: 'row',
		gap: 3,
	},
	button: {
		padding: 15,
		backgroundColor: '#53B175',
		borderRadius: 99,
		marginTop: '80%',
	},
	logoutText: {
		color: '#ffffff',
		textAlign: 'center',
		fontFamily: 'Gilroy',
		fontSize: 17,
	},
});
