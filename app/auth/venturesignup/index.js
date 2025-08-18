
import { View, Text, Image, TouchableOpacity, ToastAndroid, TextInput } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useNavigation, useRouter } from 'expo-router';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../../../configs/FirebaseConfig';
import { StyleSheet } from 'react-native';
import { db } from '../../../configs/FirebaseConfig'; // Import Firestore DB
import { setDoc, doc } from 'firebase/firestore'; // Firestore functions

export default function VentureSignUp() {
    const navigation = useNavigation();
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [shopName, setShopName] = useState(''); // Changed from 'name' to 'shopName'

    useEffect(() => {
      navigation.setOptions({ headerShown: false });
    }, []);

    const OnCreateAccount = () => {
        if (!email || !password || !shopName) {
            ToastAndroid.show('Please fill all fields', ToastAndroid.SHORT);
            return;
        }

        createUserWithEmailAndPassword(auth, email, password)
        .then(async (userCredential) => {
            const user = userCredential.user;

            // ✅ Update Firebase Authentication Profile with Shop Name
            await updateProfile(user, { displayName: shopName });

            // ✅ Store User Data in Firestore Database
            await setDoc(doc(db, 'users', user.uid), {
                uid: user.uid,
                shopName: shopName, // Changed from 'name' to 'shopName'
                email: user.email,
                createdAt: new Date(),
            });

            ToastAndroid.show('Account Created Successfully!', ToastAndroid.SHORT);
            
            // ✅ Redirect to Sign In Page
            router.replace('/auth/venturesign-in');
            
        })
        .catch((error) => {
            if (error.code === 'auth/email-already-in-use') {
                ToastAndroid.show('Email already in use. Try another!', ToastAndroid.SHORT);
            } else if (error.code === 'auth/weak-password') {
                ToastAndroid.show('Password too weak! Try again.', ToastAndroid.SHORT);
            } else {
                ToastAndroid.show('Something went wrong. Try again!', ToastAndroid.SHORT);
            }
            console.error('Signup Error:', error.message);
        });
    };

    return (
        <View style={{ flex: 1 }}>
            <View style={styles.mainContainer}>
                <Image source={require('./../../../assets/images/Blue.png')} 
                    style={{ width: 100, height: 100 }} 
                />
                
                <View style={styles.titleContainer}>
                    <Text style={styles.titleText}>Create New Account</Text>
                </View>

                {/* Shop Name Input */}
                <View>
                    <Text style={styles.label}>Shop Name</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter shop name"
                        onChangeText={(value) => setShopName(value)} // Changed from 'setName' to 'setShopName'
                    />
                </View>

                {/* Email Input */}
                <View>
                    <Text style={styles.label}>Email</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter your email"
                        keyboardType="email-address"
                        onChangeText={(value) => setEmail(value)}
                    />
                </View>

                {/* Password Input */}
                <View>
                    <Text style={styles.label}>Password</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter your password"
                        secureTextEntry={true}
                        onChangeText={(value) => setPassword(value)}
                    />
                </View>

                {/* Buttons */}
                <View style={styles.buttonContainer}>
                    {/* ✅ Create Account Button */}
                    <TouchableOpacity onPress={OnCreateAccount} style={styles.button}>
                        <Text style={styles.buttonText}>Create Account</Text> 
                    </TouchableOpacity>

                    {/* 🔁 Already have an account? Sign In */}
                    <TouchableOpacity onPress={() => router.replace('auth/venturesign-in')} style={styles.button}>
                        <Text style={styles.buttonText}>Sign In</Text> 
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    mainContainer: {
        display: 'flex',
        padding: 25,
        alignItems: 'center',
        height: '100%',
        backgroundColor: '#fff',
    },
    titleContainer: {
        backgroundColor: '#fff',
        display: 'flex',
        padding: 25,
        paddingTop: 50,
        alignItems: 'left',
    },
    titleText: {
        color: '#0097b2',
        fontFamily: 'Gilroy-Bold',
        fontSize: 26,
        textAlign: 'center',
    },
    label: {
        color: '#0097b2',
        fontFamily: 'Gilroy-Bold',
        fontSize: 24,
        marginTop: 30,
    },
    input: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#0097b2',
        borderRadius: 10,
        padding: 10,
        width: 350,
        height: 50,
        marginTop: 10,
    },
    buttonContainer: {
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        marginTop: 20,
    },
    button: {
        borderColor: '#0097b2',
        backgroundColor: '#0097b2',
        borderRadius: 10,
        padding: 10,
        width: 350,
        height: 50,
        marginTop: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontFamily: 'Gilroy-Bold',
        fontSize: 20,
    },
});