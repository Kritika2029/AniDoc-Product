// import React, { useEffect, useState } from 'react';
// import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
// import { useRouter } from 'expo-router';
// import { useNavigation } from 'expo-router';


// export default function OrderAccepted() {
//   const router = useRouter();
//     const navigation = useNavigation();

//   useEffect(() => {
//         navigation.setOptions({
//           headerShown: true,
//           headerTransparent: true,
//         headerTitle:''
//         });
//       }, [navigation]);
//   return (
//     <View style={styles.container}>
//       <Image source={require('../assets/images/Group 6872.png')} style={styles.image} />
//       <Text style={styles.title}>Your Order has been accepted</Text>
//       <Text style={styles.subtitle}>
//         Your items have been placed and are on their way to being processed
//       </Text>
//       <TouchableOpacity onPress={() => router.replace('(tabs)/shop')} style={styles.button}>
//         <Text style={styles.buttonText}>Back to home</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#F9F9F9',
//     padding: 20,
//   },
//   image: {
//     width: 150,
//     height: 150,
//     marginBottom: 20,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     color: '#333',
//     textAlign: 'center',
//   },
//   subtitle: {
//     fontSize: 14,
//     color: '#777',
//     textAlign: 'center',
//     marginVertical: 10,
//   },
//   button: {
//     marginTop: 20,
//     backgroundColor: '#53B175',
//     paddingVertical: 12,
//     paddingHorizontal: 30,
//     borderRadius: 8,
//   },
//   buttonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
// });

import React, { useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useNavigation } from 'expo-router';

export default function OrderAccepted() {
  const router = useRouter();
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      headerShown: false, // Hide the back button
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image source={require('../assets/images/Group 6872.png')} style={styles.image} />
      <Text style={styles.title}>Your Order has been accepted</Text>
      <Text style={styles.subtitle}>
        Your items have been placed and are on their way to being processed
      </Text>
      <TouchableOpacity onPress={() => router.replace('(tabs)/shop')} style={styles.button}>
        <Text style={styles.buttonText}>Back to home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    padding: 20,
  },
  image: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
    marginVertical: 10,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#53B175',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
