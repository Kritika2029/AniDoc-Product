import { View, Text, Image, Pressable, ScrollView, Alert } from 'react-native';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import { db } from '../../../configs/FirebaseConfig'; // Ensure Firebase is set up correctly
import { collection, doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

export default function ProductInfo({ product }) {
  const [seeMore, setSeeMore] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const auth = getAuth(); // Firebase Auth instance

  useEffect(() => {
    console.log( ' SSADSADSD ',product)
  }, [])

  // Function to add product to Firestore cart collection
  const addToCart = async () => {
    const user = auth.currentUser;
    if (!user) {
      Alert.alert('Login Required', 'You need to be logged in to add items to the cart.');
      return;
    }

    const userId = user.uid;
    const cartRef = doc(db, 'carts', userId);
    console.log(cartRef)
    
    try {
      // Get the existing cart data
      const cartSnapshot = await getDoc(cartRef);
      let cartData = cartSnapshot.exists() ? cartSnapshot.data() : { items: [] };

      // Check if product is already in cart
      const existingIndex = cartData.items.findIndex(item => item.id === product.id);

      if (existingIndex !== -1) {
        // Product exists, update quantity
        cartData.items[existingIndex].quantity += quantity;
      } else {
        // Add new product

        cartData.items.push({
          id: product.id || 0,
          name: product.data.name || '',
          price: product.data.Price || 0, 
          imageUrl: product.data?.imageUrl || '',
          quantity: quantity || ''
        });
      }

      // Update Firestore
      await setDoc(cartRef, cartData);
      Alert.alert('Success', `${product.data.name} added to cart!`);
    } catch (error) {
      console.error('Error adding to cart:', error);
      Alert.alert('Error', 'Failed to add product to cart.');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F5F5F5' }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Product Image */}
        <Image
          source={{ uri: product?.data?.imageUrl }}
          style={{
            width: '100%',
            height: 400,
            resizeMode: 'contain',
            backgroundColor: '#F8F8F8'
          }}
        />

        {/* Product Details */}
        <View style={{ padding: 20, backgroundColor: 'white', borderRadius: 10, marginTop: -20 }}>
          <Text style={{ fontFamily: 'Gilroy-Bold', fontSize: 24 }}>
            {product?.data?.name}
          </Text>

          {/* Quantity Selector & Price */}
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10, justifyContent: 'space-between' }}>
            {/* Quantity Controls */}
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Pressable
                onPress={() => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))}
                style={{
                  backgroundColor: '#E0E0E0',
                  width: 35,
                  height: 35,
                  borderRadius: 8,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 10
                }}
              >
                <Text style={{ fontSize: 20 }}>-</Text>
              </Pressable>
              <Text style={{ fontSize: 18, fontFamily: 'Gilroy-Bold' }}>{quantity}</Text>
              <Pressable
                onPress={() => setQuantity((prev) => prev + 1)}
                style={{
                  backgroundColor: '#53B175',
                  width: 35,
                  height: 35,
                  borderRadius: 8,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginLeft: 10
                }}
              >
                <Text style={{ fontSize: 20, color: 'white' }}>+</Text>
              </Pressable>
            </View>

            {/* Price */}
            <Text style={{ fontFamily: 'Gilroy-Bold', fontSize: 22, color: '#000' }}>
              Rs {product?.data?.Price}
            </Text>
          </View>

          {/* Shipping & Return Details */}
          <View style={{ marginTop: 15 }}>
            <Text style={{ fontFamily: 'Gilroy-SemiBold', fontSize: 16, color: '#4F4F4F' }}>
              🚚 14 Days Free Return
            </Text>
          </View>
        </View>

        {/* Product Description */}
        <View style={{ backgroundColor: 'white', padding: 20, borderRadius: 10, margin: 20 }}>
          <Text style={{ fontFamily: 'Gilroy-Bold', fontSize: 18, marginBottom: 10 }}>
            Product Detail
          </Text>

          <Text numberOfLines={seeMore ? 3 : undefined} style={{ fontFamily: 'Gilroy-SemiBold', fontSize: 16, color: '#4F4F4F' }}>
            {product?.data?.Description}
          </Text>

          {/* See More / See Less Button */}
          <Pressable onPress={() => setSeeMore(!seeMore)}>
            <Text style={{ fontFamily: 'Gilroy-Regular', fontSize: 14, color: '#53B175', marginTop: 5 }}>
              {seeMore ? 'See More' : 'See Less'}
            </Text>
          </Pressable>

          {/* Additional Product Info */}
          {/* <Text style={{ fontFamily: 'Gilroy-SemiBold', fontSize: 16, marginTop: 10, color: '#4F4F4F' }}>
            Brand: {product?.data?.Brand}
          </Text> */}
          <Text style={{ fontFamily: 'Gilroy-SemiBold', fontSize: 16, color: '#4F4F4F' }}>
            Type: {product?.data?.Category}
          </Text>
          {/* <Text style={{ fontFamily: 'Gilroy-SemiBold', fontSize: 16, color: '#4F4F4F' }}>
            Quantity: {product?.data?.Quantity}
          </Text> */}
        </View>
      </ScrollView>

      {/* Add to Basket Button (Fixed at Bottom) */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          backgroundColor: 'white',
          paddingVertical: 10,
          paddingHorizontal: 20,
          borderTopWidth: 1,
          borderTopColor: '#E0E0E0'
        }}
      >
        <Pressable
          onPress={addToCart}
          style={{
            backgroundColor: '#53B175',
            paddingVertical: 15,
            borderRadius: 10,
            alignItems: 'center'
          }}
        >
          <Text style={{ fontFamily: 'Gilroy-Bold', fontSize: 18, color: 'white' }}>Add To Basket</Text>
        </Pressable>
      </View>
    </View>
  );
}
