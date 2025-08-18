// import { View, Text,Image, TextInputBase, TouchableOpacity, ToastAndroid } from 'react-native'
// import React, { useEffect } from 'react'
// import { useNavigation } from 'expo-router';
// import { Colors } from 'react-native/Libraries/NewAppScreen';
// import { TextInput } from 'react-native';
// import { StyleSheet } from 'react-native';
// import { useRouter } from 'expo-router';
// import { createUserWithEmailAndPassword, getAuth } from 'firebase/auth';
// import { auth } from './../../../configs/FirebaseConfig';
// import { useState } from 'react';

// export default function SignUp() {
//     const navigation = useNavigation();
//     const router = useRouter();

//     const [email, setEmail] = useState();
//     const [password, setPassword] = useState();
//     const [name, setName] = useState();


//     useEffect(() => {
//       navigation.setOptions({
//         headerShown: false
//       });
//     }, []);

//  const OnCreateAccount = () => {

//     if(!email && !password && !name){
//         ToastAndroid.show('Please fill all fields', ToastAndroid.SHORT);
//         return;
//     }


//     createUserWithEmailAndPassword(auth, email, password)
//   .then((userCredential) => {
//     // Signed up 
//     const user = userCredential.user;
//     console.log(user);
    
//     // ...
//   })
//   .catch((error) => {
//     const errorCode = error.code;
//     const errorMessage = error.message;
//     console.log(errorMessage, errorCode);
//     // ..
//   });
//  }

//   return (
//     <View style={{ flex: 1 }}>
//       <View style={{
//           display: 'flex',
//           padding: 25,
//           alignItems: 'center',
//           height: '100%',
//           backgroundColor: '#fff',
//         }}
//         >
//         <Image source={require('./../../../assets/images/Greenlogo.png')} 
//         style={{width: 100, height: 100}} 
//         imageAlign='center'
//         />
      
//         <View
//           style={{
//           backgroundColor: '#fff',
//           display: 'flex',
//           padding: 25,
//           paddingTop: 50,
//           alignItems: 'left',}}>
//           <Text style={{
//             color: '#53B175',
//             fontFamily: 'Gilroy-Bold',
//             fontSize: 26,
//             textAlign: 'centre',
//           }}>Create New Account</Text>
//         </View>
//         <View>
//           <Text style={{
//                   color: '#53B175',
//                   fontFamily: 'Gilroy-Bold',
//                   fontSize: 24,
//                   marginTop: 30,
//                 }}>Name</Text>
//           <TextInput
//                   style={styles.input}
//                   placeholder="Enter your name"
//                   onChangeText={(value) => setName(value)}
//                 />
//         </View>

//         <View>
//                 <Text style={{
//                   color: '#53B175',
//                   fontFamily: 'Gilroy-Bold',
//                   fontSize: 24,
//                   marginTop: 30,
//                 }}>Email</Text>
//                 <TextInput
//                   style={styles.input}
//                   onChangeText={(value) => setEmail(value)}
//                   placeholder="Enter your email"
//                 />
//               </View>
//               <View>
//                 <Text style={{
//                   color: '#53B175',
//                   fontFamily: 'Gilroy-Bold',
//                   fontSize: 24,
//                   marginTop: 30,
//                 }}>Password</Text>
//                 <TextInput
//                   style={styles.input}
//                   onChangeText={(value) => setPassword(value)}
//                   placeholder="Enter your password"
//                 />
//               </View>
//         <View style={{
//               display: 'flex',
//               alignItems: 'center',
//               height: '100%',
//               backgroundColor: '#fff',
//           }}>
//               <TouchableOpacity 
//                    onPress={OnCreateAccount} 
//                    style={{
//                    borderColor: '#53B175',
//                    backgroundColor: '#53B175',
//                    borderRadius: 10,
//                    padding: 10,
//                    width: 350,
//                    height: 50,
//                    marginTop: 10,
//                    }}>
//                    <Text style={{
//                    color: '#fff',
//                    fontFamily: 'Gilroy-Bold',
//                    fontSize: 20,
//                    textAlign: 'center',
//                     }}>Create Account</Text> 
//               </TouchableOpacity>
//                <TouchableOpacity 
//                               onPress={() => router.replace('./sign-in')}
//                               style={{
//                               borderColor: '#53B175',
//                               backgroundColor: '#53B175',
//                               borderRadius: 10,
//                               padding: 10,
//                               width: 350,
//                               height: 50,
//                               marginTop: 10,
//                               }}>
//                             <Text style={{
//                               color: '#fff',
//                               fontFamily: 'Gilroy-Bold',
//                               fontSize: 20,
//                               textAlign: 'center',
//                             }}>SignIn</Text> 
//                           </TouchableOpacity>
//         </View>
//       </View>
//     </View>
//     // </View>
//   )
// }
// const styles = StyleSheet.create({
//     input:{
//         backgroundColor: '#fff',
//         borderWidth: 1,
//         borderColor: '#53B175',
//         borderRadius: 10,
//         padding: 10,
//         width: 350,
//         height: 50,
//         marginTop: 10,
//     }

// })




import { View, Text, Image, TouchableOpacity, ToastAndroid, TextInput } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useNavigation, useRouter } from 'expo-router';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../../../configs/FirebaseConfig';
import { StyleSheet } from 'react-native';
import { db } from '../../../configs/FirebaseConfig'; // Import Firestore DB
import { setDoc, doc } from 'firebase/firestore'; // Firestore functions

export default function SignUp() {
    const navigation = useNavigation();
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');

    useEffect(() => {
      navigation.setOptions({ headerShown: false });
    }, []);

    const OnCreateAccount = () => {
        if (!email || !password || !name) {
            ToastAndroid.show('Please fill all fields', ToastAndroid.SHORT);
            return;
        }

        createUserWithEmailAndPassword(auth, email, password)
        .then(async (userCredential) => {
            const user = userCredential.user;

            // ✅ Update Firebase Authentication Profile with Name
            await updateProfile(user, { displayName: name });

            // ✅ Store User Data in Firestore Database
            await setDoc(doc(db, 'users', user.uid), {
                uid: user.uid,
                name: name,
                email: user.email,
                createdAt: new Date(),
            });

            ToastAndroid.show('Account Created Successfully!', ToastAndroid.SHORT);
            
            // ✅ Redirect to Sign In Page
            router.replace('/auth/sign-in');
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
                <Image source={require('./../../../assets/images/Greenlogo.png')} 
                    style={{ width: 100, height: 100 }} 
                />
                
                <View style={styles.titleContainer}>
                    <Text style={styles.titleText}>Create New Account</Text>
                </View>

                {/* Name Input */}
                <View>
                    <Text style={styles.label}>Name</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter your name"
                        onChangeText={(value) => setName(value)}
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
                    <TouchableOpacity onPress={() => router.replace('/auth/sign-in')} style={styles.button}>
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
        color: '#53B175',
        fontFamily: 'Gilroy-Bold',
        fontSize: 26,
        textAlign: 'center',
    },
    label: {
        color: '#53B175',
        fontFamily: 'Gilroy-Bold',
        fontSize: 24,
        marginTop: 30,
    },
    input: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#53B175',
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
        borderColor: '#53B175',
        backgroundColor: '#53B175',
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
