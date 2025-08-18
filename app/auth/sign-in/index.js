
import { View, Text, Image, TextInputBase, TouchableOpacity, ToastAndroid } from 'react-native'
import React,{useEffect, useState} from 'react'
import { useNavigation } from 'expo-router';
import { Colors } from 'react-native/Libraries/NewAppScreen';
import { TextInput } from 'react-native';
import { StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../../configs/FirebaseConfig';

export default function SignIn() {
    const navigation = useNavigation();
    const router = useRouter();

    const [email, setEmail] = useState();
    const [password, setPassword] = useState();

    useEffect(() => {
      navigation.setOptions({
        headerShown: false
      });
    }, []);

    const OnSignIn = () => {
      if(!email || !password){
              ToastAndroid.show('Please fill all fields', ToastAndroid.SHORT);
              return;
          }

      signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    console.log(user);
    ToastAndroid.show('Sign In Successful', ToastAndroid.SHORT);
    router.replace('/(tabs)/shop'); // Navigate to shop.jsx
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log(errorMessage, errorCode);
    if(errorCode =='auth/invalid-credential'){
      ToastAndroid.show('Invalid Email or Password', ToastAndroid.SHORT);
    }
  });
    }

  return (
    <View style={{
        display: 'flex',
        alignItems: 'center',
        height: '100%',
        backgroundColor: '#fff',
    }}>
        <View style={{
        display: 'flex',
        marginTop: 50,
        alignItems: 'center',
        height: '100%',
      }}>
      <Image source={require('./../../../assets/images/Greenlogo.png')} 
      style={{width: 100, height: 100}} 
      imageAlign='center'
      />
    <View style={{
        padding: 25,
        paddingTop: 50,
    }}>
      <Text style={{
        color: '#53B175',
        fontFamily: 'Gilroy-Bold',
        fontSize: 36,
        textAlign: 'left',
      }}>Let's Sign You In</Text>
      <Text style={{
        color: '#53B175',
        fontFamily: 'Gilroy-Bold',
        fontSize: 24,
        textAlign: 'left',
      }}>Welcome Back</Text>

      <View>
        <Text style={{
          color: '#53B175',
          fontFamily: 'Gilroy-Bold',
          fontSize: 24,
          textAlign: 'left',
          marginTop: 30,
        }}>Email</Text>
        <TextInput
          style={styles.input}
          onChangeText={(value) => setEmail(value)}
          placeholder="Enter your email"
        />
      </View>
      <View>
        <Text style={{
          color: '#53B175',
          fontFamily: 'Gilroy-Bold',
          fontSize: 24,
          textAlign: 'left',
          marginTop: 30,
        }}>Password</Text>
        <TextInput
          style={styles.input}
          onChangeText={(value) => setPassword(value)}
          placeholder="Enter your password"
          secureTextEntry
        />
      </View>
            <TouchableOpacity onPress={OnSignIn} style={{
                marginTop: 20,
                padding: 15,
                backgroundColor: '#53B175',
                borderRadius: 10,
                }}>
              <Text style={{
                color: '#fff',
                fontFamily: 'Gilroy-Bold',
                fontSize: 20,
                textAlign: 'center',
              }}>Sign In</Text> 
            </TouchableOpacity>
            <TouchableOpacity 
                    onPress={() => router.replace('auth/sign-up')}
                style={{
                borderColor: '#53B175',
                borderWidth: 1,
                borderRadius: 10,
                padding: 10,
                width: 350,
                height: 50,
                marginTop: 10,
                }}>
              <Text style={{
                color: '#53B175',
                fontFamily: 'Gilroy-Bold',
                fontSize: 20,
                textAlign: 'center',
              }}>Create Account</Text> 
            </TouchableOpacity>
            <TouchableOpacity 
                    onPress={() => router.replace('auth/venturesign-in')}
                style={{
                borderColor: '#53B175',
                borderWidth: 1,
                borderRadius: 10,
                padding: 10,
                width: 350,
                height: 50,
                marginTop: 10,
                }}>
              <Text style={{
                color: '#53B175',
                fontFamily: 'Gilroy-Bold',
                fontSize: 20,
                textAlign: 'center',
              }}>Vendor Login</Text> 
            </TouchableOpacity>
    </View>
    </View>
    </View>
  )
}

const styles = StyleSheet.create({
    input:{
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#53B175',
        borderRadius: 10,
        padding: 10,
        width: 350,
        height: 50,
        marginTop: 10,
    }
})
