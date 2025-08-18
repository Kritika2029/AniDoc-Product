

// import { View, Text, Pressable } from 'react-native';
// import React, { useEffect, useState } from 'react';
// import { auth } from '../configs/FirebaseConfig'; // Import Firebase Auth
// import { useNavigation, useRouter } from 'expo-router';

// export default function MyDetails() {
//   const [user, setUser] = useState(null);
//   const router = useRouter();
//   const navigation = useNavigation();

//   useEffect(() => {
//     navigation.setOptions({
//       headerShown: true,
//       headerTransparent: true,
//       headerTitle: '',
//       headerLeft: () => (
//         <Pressable onPress={() => router.replace('/cart')} style={{ padding: 10 }}>
//           <Text style={{ fontSize: 18, color: '#53B175' }}>← Back</Text>
//         </Pressable>
//       ),
//     });
//   }, [navigation]);

//   useEffect(() => {
//     const currentUser = auth.currentUser;
//     if (currentUser) {
//       setUser({
//         name: currentUser.displayName || "No Name Provided",
//         email: currentUser.email,
//       });
//     }
//   }, []);

//   return (
//     <View style={styles.container}>
//       {user ? (
//         <>
//           <View style={styles.infoBox}>
//             <Text style={styles.label}>Name</Text>
//             <Text style={styles.infoText}>{user.name}</Text>
//           </View>

//           <View style={styles.infoBox}>
//             <Text style={styles.label}>Email</Text>
//             <Text style={styles.infoText}>{user.email}</Text>
//           </View>
//         </>
//       ) : (
//         <Text>Loading user details...</Text>
//       )}

//       <View style={styles.infoBox}>
//         <Text style={styles.label}>Payment</Text>
//         <Text style={styles.infoText}>Cash On Delivery</Text>
//       </View>

//       {/* Buy Button */}
//       <Pressable style={styles.button} onPress={() => router.replace('congratulation')}>
//         <Text style={styles.buttonText}>Buy</Text>
//       </Pressable>
//     </View>
//   );
// }

// // Styles
// const styles = {
//   container: {
//     marginTop: 50,
//     flex: 1,
//     padding: 20,
//     backgroundColor: '#F5F5F5',
//     alignItems: 'center',
//   },
//   infoBox: {
//     width: '90%',
//     backgroundColor: '#FFFFFF',
//     borderColor: '#53B175',
//     borderWidth: 2,
//     borderRadius: 10,
//     padding: 15,
//     marginBottom: 15,
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowRadius: 5,
//     elevation: 3,
//   },
//   label: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#53B175',
//     marginBottom: 5,
//   },
//   infoText: {
//     fontSize: 16,
//     color: '#333',
//   },
//   button: {
//     marginTop: 30,
//     padding: 12,
//     backgroundColor: '#53B175',
//     borderRadius: 8,
//     width: '90%',
//     alignItems: 'center',
//   },
//   buttonText: {
//     fontSize: 16,
//     color: 'white',
//     fontWeight: 'bold',
//   },
// };


import { View, Text, Pressable, TextInput, Alert } from 'react-native';
import React, { useEffect, useState } from 'react';
import { auth, db } from '../configs/FirebaseConfig'; // Import Firestore & Auth
import { useLocalSearchParams, useNavigation, useRouter } from 'expo-router';
import { doc, setDoc } from 'firebase/firestore';

export default function MyDetails() {
  const [user, setUser] = useState(null);
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const router = useRouter();
  const navigation = useNavigation();
  const { products } = useLocalSearchParams(); // Get products from navigation params
  
  console.log('Products:', products); // Debugging: Log products
  
  
  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      headerTransparent: true,
      headerTitle: '',
      headerLeft: () => (
        <Pressable onPress={() => router.replace('/cart')} style={{ padding: 10 }}>
          <Text style={{ fontSize: 18, color: '#53B175' }}>← Back</Text>
        </Pressable>
      ),
    });
  }, [navigation]);

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      setUser({
        uid: currentUser.uid,
        name: currentUser.displayName || 'No Name Provided',
        email: currentUser.email,
      });
    }
  }, []);

  // 🔹 Function to Save Delivery Details to Firestore
  const handleBuy = async () => {
    if (!phone || !address) {
      Alert.alert('Error', 'Please enter both phone number and address.');
      return;
    }

    if (!user) {
      Alert.alert('Error', 'User not found. Please log in.');
      return;
    }

    // if (!products || products.length === 0) {
    //     Alert.alert('Error', 'No products in the cart.');
    //     return;
    // }


    const deliveryRef = doc(db, 'delivery', user.uid); // Document for the user
    try {
      await setDoc(deliveryRef, {
        name: user.name,
        email: user.email,
        phone,
        address,
        //products: JSON.parse(products), // Parse products if passed as a string
        timestamp: new Date(), // Timestamp for order tracking
      });

      Alert.alert('Success', 'Your order has been placed.');
      router.replace('congratulation'); // Navigate to the confirmation screen
    } catch (error) {
      console.error('Error saving delivery details:', error);
      Alert.alert('Error', 'Failed to place order. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      {user ? (
        <>
          <View style={styles.infoBox}>
            <Text style={styles.label}>Name</Text>
            <Text style={styles.infoText}>{user.name}</Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.infoText}>{user.email}</Text>
          </View>
        </>
      ) : (
        <Text>Loading user details...</Text>
      )}

      {/* Phone Number Input */}
      <View style={styles.inputBox}>
        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter phone number"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
      </View>

      {/* Address Input */}
      <View style={styles.inputBox}>
        <Text style={styles.label}>Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter delivery address"
          multiline
          value={address}
          onChangeText={setAddress}
        />
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Payment</Text>
        <Text style={styles.infoText}>Cash On Delivery</Text>
      </View>

      {/* Buy Button */}
      <Pressable style={styles.button} onPress={handleBuy}>
        <Text style={styles.buttonText}>Buy</Text>
      </Pressable>
    </View>
  );
}

// 🔹 Styles
const styles = {
  container: {
    marginTop: 50,
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
  },
  infoBox: {
    width: '90%',
    backgroundColor: '#FFFFFF',
    borderColor: '#53B175',
    borderWidth: 2,
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  inputBox: {
    width: '90%',
    backgroundColor: '#FFFFFF',
    borderColor: '#53B175',
    borderWidth: 2,
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#53B175',
    marginBottom: 5,
  },
  infoText: {
    fontSize: 16,
    color: '#333',
  },
  input: {
    fontSize: 16,
    color: '#333',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingVertical: 5,
  },
  button: {
    marginTop: 30,
    padding: 12,
    backgroundColor: '#53B175',
    borderRadius: 8,
    width: '90%',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
  },
};
