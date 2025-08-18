import { useLocalSearchParams, useNavigation } from 'expo-router';
import { useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import DoctorInfo from '../components/info/doctorinfo'
//import AddCart from '../components/addcart'
import { ScrollView } from 'react-native';


export default function DoctorDetails() {
  const doctor = useLocalSearchParams(); // Get the product data
  const navigation=useNavigation();

  useEffect(()=>{
    navigation.setOptions({
        headerTransparent:false,
        headerTitle: doctor?.Name,
    })
  })
  return (
    <View>
      <ScrollView>
        {/* Doctor Info */}
        <DoctorInfo doctor={doctor}/>
        
        </ScrollView>


        
    </View>
  );
}

const styles = StyleSheet.create({
  cartBtn:{
    padding: 15,
    backgroundColor: '#53B175'
  },
  bottomContainer:{
      position:'absolute',
      width:'100%',
      height: 50,
      bottom: 0
  }
})

