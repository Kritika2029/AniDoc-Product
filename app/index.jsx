import { Pressable, Text, View, Image, TouchableOpacity } from "react-native";
import React, { useEffect } from "react";
import { StyleSheet } from "react-native";
import { useRootNavigationState, useRouter } from "expo-router";

export default function Index() {
  const rootNavigation = useRootNavigationState();
  useEffect(() => {
    CheckNavLoaded();
  }, []);

  const CheckNavLoaded=()=>{
    if(!useRootNavigationState.key)
      return null;
  }

  const router=useRouter();
  return (
    <View style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100%',
      backgroundColor: '#53B175',
    }}
    >
    <Image source={require('./../assets/images/New 1.png')} 
    style={{width: 200, height: 200}} 
    imageAlign='center'
    />
    <View style={{
      padding: 20,
      display: 'flex',
      alignItems: 'center',
    }}>
      <Text style={{
        color: '#ffffff',
          fontFamily: 'Gilroy-Bold',
          fontSize: 24,
          textAlign: 'center'
      }}>Welcome to PetAid</Text>
        
       <TouchableOpacity style={styles.button}
          onPress={() => router.push('auth/sign-in')}
          // onPress={() => router.push('/(tabs)/shop')}
       >
        <Text style={{
        color: '#53B175',
        fontFamily: 'Gilroy-Bold',
        fontSize: 24,
        textAlign: 'center',
        }}>Get Started</Text>
        </TouchableOpacity> 
     </View>
    </View>
  );
}
const styles =StyleSheet.create({
  container: {
    backgroundColor: '#53B175',
    borderRadius: 10,
    padding: 10,
    width: 200,
    display: 'flex',
    alignItems: 'center',
    marginTop: 20,
  },
  button: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 10,
    width: 200,
    display: 'flex',
    alignItems: 'center',
    marginTop: '20%',
  },
})