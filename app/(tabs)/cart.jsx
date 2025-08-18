
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet, RefreshControl } from 'react-native';
import React, { useEffect, useState } from 'react';
import { db, auth } from '@/configs/FirebaseConfig';
import { doc, onSnapshot, updateDoc } from 'firebase/firestore';
import { useRouter } from 'expo-router';

export default function CartList() {
  const router = useRouter();
  const [cartList, setCartList] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  // 🔄 Fetch cart items in real-time
  useEffect(() => {
    const user = auth.currentUser;
    if (!user) {
      console.log('No user logged in');
      return;
    }

    const userId = user.uid;
    const cartRef = doc(db, 'carts', userId);

    // Set up a real-time listener
    const unsubscribe = onSnapshot(cartRef, (cartSnapshot) => {
      if (cartSnapshot.exists()) {
        const cartData = cartSnapshot.data();
        setCartList(cartData.items || []); // Update cart list
        calculateTotal(cartData.items || []); // Calculate total amount
      } else {
        console.log('Cart is empty');
        setCartList([]);
        setTotalAmount(0);
      }
    });

    // Clean up the listener when the component unmounts
    return () => unsubscribe();
  }, []);

  // 🧮 Calculate total amount
  const calculateTotal = (items) => {
    const total = items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
    setTotalAmount(total);
  };

  // 🔺 Increase Quantity
  const increaseQuantity = async (productId) => {
    const updatedCart = cartList.map((item) =>
      item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
    );
    await updateCart(updatedCart);
  };

  // 🔻 Decrease Quantity
  const decreaseQuantity = async (productId) => {
    const updatedCart = cartList
      .map((item) => (item.id === productId ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item))
      .filter((item) => item.quantity > 0);
    await updateCart(updatedCart);
  };

  // ❌ Remove Product
  const removeFromCart = async (productId) => {
    const updatedCart = cartList.filter((item) => item.id !== productId);
    await updateCart(updatedCart);
  };

  // 🛒 Update Firestore Cart
  const updateCart = async (updatedCart) => {
    const userId = auth.currentUser?.uid;
    if (!userId) return;
    await updateDoc(doc(db, 'carts', userId), { items: updatedCart });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={cartList}
        numColumns={2}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: '/product-details/',
                params: item, // Pass product details
              })
            }
            style={styles.productCard}
          >
            <Image source={{ uri: item?.imageUrl }} style={styles.image} />
            <Text style={styles.productName}>{item?.name}</Text>
            <Text style={styles.productDetails}>Qty: {item?.quantity}</Text>
            <Text style={styles.productPrice}>Rs {item?.price}</Text>

            {/* Quantity Controls */}
            <View style={styles.quantityContainer}>
              <TouchableOpacity onPress={() => decreaseQuantity(item.id)} style={styles.quantityBtn}>
                <Text style={styles.quantityText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.quantityValue}>{item.quantity}</Text>
              <TouchableOpacity onPress={() => increaseQuantity(item.id)} style={styles.quantityBtn}>
                <Text style={styles.quantityText}>+</Text>
              </TouchableOpacity>
            </View>

            {/* Remove Button */}
            <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.removeBtn}>
              <Text style={styles.removeText}>❌ Remove</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />

      {/* Buy Button & Total Price */}
      {cartList.length > 0 && (
        <View style={styles.bottomContainer}>
          <Text style={styles.totalText}>Total: Rs {totalAmount}</Text>
          <TouchableOpacity
            onPress={() => router.replace('buy')}
            style={styles.buyButton}
          >
            <Text style={styles.buyText}>Buy Now</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    paddingHorizontal: 10,
  },
  productCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    borderColor: '#53B175',
    borderWidth: 1,
    padding: 10,
    margin: 10,
    flex: 1,
    maxWidth: '70%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  productName: {
    fontFamily: 'Gilroy-Bold',
    fontSize: 14,
    textAlign: 'center',
    color: '#333',
  },
  productDetails: {
    fontFamily: 'Gilroy-Medium',
    fontSize: 12,
    color: '#555',
    textAlign: 'center',
    marginVertical: 2,
  },
  productPrice: {
    fontFamily: 'Gilroy-Bold',
    fontSize: 14,
    color: '#53B175',
    textAlign: 'center',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  quantityBtn: {
    padding: 5,
    backgroundColor: '#53B175',
    borderRadius: 5,
  },
  quantityText: {
    color: 'white',
    fontSize: 16,
    paddingHorizontal: 10,
  },
  quantityValue: {
    fontSize: 16,
    marginHorizontal: 10,
  },
  removeBtn: {
    marginTop: 5,
    backgroundColor: '#FF6347',
    padding: 5,
    borderRadius: 5,
  },
  removeText: {
    color: 'white',
    fontSize: 12,
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    padding: 15,
    borderTopColor: '#ccc',
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  buyButton: {
    backgroundColor: '#53B175',
    padding: 10,
    borderRadius: 5,
  },
  buyText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});