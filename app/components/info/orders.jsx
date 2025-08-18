// import { View, Text, Pressable } from 'react-native';
// import React, { useEffect, useState } from 'react';
// import { auth } from '../../../configs/FirebaseConfig'; // Import Firebase Auth
// import { useNavigation, useRouter } from 'expo-router';
// import { db } from '../../../configs/FirebaseConfig';

// export default function Orders() {
//   const [user, setUser] = useState(null);
//   const router = useRouter();
//   const navigation = useNavigation();



//   useEffect(() => {
//       navigation.setOptions({
//         // headerShown: true,
//         headerTransparent: true,
//         headerTitle:''
//       });
//     }, [navigation]);

//   useEffect(() => {
//     const currentUser = auth.currentUser;
//     if (currentUser) {
//       setUser({
//         name: currentUser.displayName || "No Name Provided", // Name may be null if not set
//         email: currentUser.email,
//       });
//     }
//   }, []);

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Orders History</Text>

//       {/* Name Box */}
//       {user ? (
//         <>
//           <View style={styles.infoBox}>
//             <Text style={styles.label}>👤 Name</Text>
//             <Text style={styles.infoText}>{user.name}</Text>
//           </View>

//           {/* Email Box */}
//           <View style={styles.infoBox}>
//             <Text style={styles.label}>📧 Email</Text>
//             <Text style={styles.infoText}>{user.email}</Text>
//           </View>
//         </>
//       ) : (
//         <Text>Loading order details...</Text>
//       )}

//       {/* Back Button */}
//       <Pressable style={styles.button} onPress={() => router.back()}>
//         <Text style={styles.buttonText}>Go Back</Text>
//       </Pressable>
//     </View>
//   );
// }

// // Styles
// const styles = {
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: '#F5F5F5',
//     alignItems: 'center',
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 20,
//     color: '#333',
//     alignItems: 'center',
//   },
//   infoBox: {
//     width: '90%',
//     backgroundColor: '#FFFFFF',
//     borderColor: '#53B175',
//     borderWidth: 2,
//     borderRadius: 10,  // Rounded rectangle
//     padding: 15,
//     marginBottom: 15,  // Space between Name & Email
//     // alignItems: 'center',
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowRadius: 5,
//     elevation: 3,  // Shadow for Android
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


import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { useNavigation, useRouter } from 'expo-router';
import { db } from '../../../configs/FirebaseConfig'; // Adjust the import path
import { auth } from '../../../configs/FirebaseConfig'; // Import Firebase auth

const OrderHistoryScreen = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
      navigation.setOptions({
        headerShown: false, // Hide the back button
      });
    }, [navigation]);

  // Fetch order history for the current user
  useEffect(() => {
    const fetchOrderHistory = async () => {
      const user = auth.currentUser;
      if (!user) {
        console.log('User not logged in');
        return;
      }

      console.log('User ID:', user.uid); // Debugging: Log user ID

      try {
        const q = query(collection(db, 'delivery'), where('userId', '==', user.uid));
        const querySnapshot = await getDocs(q);

        console.log('Number of orders found:', querySnapshot.size); // Debugging: Log number of orders
        querySnapshot.forEach((doc) => {
          console.log('Order data:', doc.id, doc.data()); // Debugging: Log each order
        });

        const orderList = [];
        querySnapshot.forEach((doc) => {
          orderList.push({ id: doc.id, ...doc.data() });
        });

        setOrders(orderList);
      } catch (error) {
        console.error('Error fetching order history:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrderHistory();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#53B175" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Order History</Text>

      {orders.length === 0 ? (
        <Text style={styles.noOrdersText}>No orders found.</Text>
      ) : (
        orders.map((order) => (
          <View key={order.id} style={styles.orderCard}>
            <Text style={styles.orderDate}>
              Order Date: {new Date(order.orderDate?.toDate()).toLocaleString()}
            </Text>
            <Text style={styles.orderStatus}>Status: {order.status}</Text>

            {order.products.map((product, index) => (
              <View key={index} style={styles.productItem}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productDetails}>
                  Quantity: {product.quantity} | Price: ${product.price.toFixed(2)}
                </Text>
              </View>
            ))}
          </View>
        ))
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F5F5',
  },
  title: {
    fontSize: 24,
    fontFamily: 'Gilroy-Bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  orderCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  orderDate: {
    fontSize: 16,
    fontFamily: 'Gilroy-SemiBold',
    marginBottom: 5,
  },
  orderStatus: {
    fontSize: 16,
    fontFamily: 'Gilroy-SemiBold',
    color: '#53B175',
    marginBottom: 10,
  },
  productItem: {
    marginBottom: 10,
  },
  productName: {
    fontSize: 16,
    fontFamily: 'Gilroy-SemiBold',
  },
  productDetails: {
    fontSize: 14,
    fontFamily: 'Gilroy-Regular',
    color: '#4F4F4F',
  },
  noOrdersText: {
    fontSize: 16,
    fontFamily: 'Gilroy-SemiBold',
    textAlign: 'center',
    marginTop: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default OrderHistoryScreen;