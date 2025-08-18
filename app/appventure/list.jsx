

import React, { useState, useEffect } from 'react';
import { View, TextInput, Text, FlatList, StyleSheet, Alert, TouchableOpacity, Image } from 'react-native';
import { collection, addDoc, updateDoc, query, where, getDocs, doc, deleteDoc, onSnapshot } from 'firebase/firestore';
import * as ImagePicker from 'expo-image-picker';
import { db } from "../../configs/FirebaseConfig"; // ✅ Import Firebase Firestore from your config
import { useNavigation } from 'expo-router';
import { useLayoutEffect } from 'react';
import Constants from 'expo-constants';
import { getAuth } from 'firebase/auth';

const VendorProductForm = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState(null);
  const [products, setProducts] = useState([]);

  const navigation = useNavigation();
  const apiKey = Constants.expoConfig.extra.IMGBB_API_KEY;

  const auth = getAuth();  // Get current Firebase Authentication instance
  const uid = auth.currentUser?.uid;  // Get the UID of the logged-in user

  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, []);

  // useEffect(() => {
  //   if (uid) {
  //     const unsubscribe = onSnapshot(
  //       query(collection(db, 'products'), where('uid', '==', uid)),
  //       (snapshot) => {
  //         setProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  //       }
  //     );

  //     return () => unsubscribe();
  //   }
  // }, [uid]);
  useEffect(() => {
    if (uid) {
      const q = query(collection(db, 'ProductList'), where('uid', '==', uid));
  
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const fetchedProducts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setProducts(fetchedProducts);
      });
  
      return () => unsubscribe(); // Cleanup listener
    }
  }, [uid]);
  


  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets.length > 0) {
      setImage(result.assets[0].uri);
      console.log("Selected Image:", result.assets[0].uri);
    } else {
      Alert.alert("Error", "No image selected.");
    }
  };

  const uploadImage = async () => {
    if (!image) return null;

    try {
      const apiKey = "563433512c4e70c0fbe92a93a30bddee"; // 🔴 Replace with your actual ImgBB API Key
      const formData = new FormData();

      formData.append("image", {
        uri: image,
        type: "image/jpeg",
        name: "product.jpg",
      });

      const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        return result.data.url;
      } else {
        Alert.alert("Upload Failed", "Failed to upload image.");
        return null;
      }
    } catch (error) {
      Alert.alert("Error", "Something went wrong while uploading.");
      console.error(error);
      return null;
    }
  };

  const handleDeleteProduct = async (productId) => {
    Alert.alert('Confirm', 'Are you sure you want to delete this product?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        onPress: async () => {
          try {
            // Delete the product from Firestore
            await deleteDoc(doc(db, 'ProductList', productId));
            Alert.alert('Deleted', 'Product has been removed.');
  
            // Manually refresh the product list to ensure the UI reflects the change
            const unsubscribe = onSnapshot(
              query(collection(db, 'ProductList'), where('uid', '==', uid)),
              (snapshot) => {
                setProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
              }
            );
  
            return () => unsubscribe();
          } catch (error) {
            Alert.alert('Error', 'Failed to delete product');
          }
        },
      },
    ]);
  };
  
  const handleAddProduct = async () => {
    if (!name || !description || !price || !quantity || !category) {
      Alert.alert('Error', 'All fields are required');
      return;
    }

    const imageUrl = await uploadImage();
    if (!imageUrl && image) {
      Alert.alert('Error', 'Failed to upload image');
      return;
    }

    try {
      // Create a query to check if the product already exists for this shopkeeper (based on uid)
      const q = query(
        collection(db, 'ProductList'),
        where('name', '==', name),
        where('Description', '==', description),
        where('Price', '==', price),
        where('Quantity', '==', quantity),
        where('Category', '==', category),
        where('imageUrl', '==', imageUrl || null),
        where('uid', '==', uid) // Check if the product belongs to the current shopkeeper's uid
      );

      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        // If the product exists, update its quantity
        const existingProduct = querySnapshot.docs[0];
        const existingProductRef = doc(db, 'ProductList', existingProduct.id);
        
        await updateDoc(existingProductRef, {
          Quantity: existingProduct.data().Quantity + parseInt(quantity), // Increment the quantity
        });

        Alert.alert('Success', 'Product quantity updated successfully');
      } else {
        // If the product does not exist, add it
        const newProduct = {
          name,
          Description: description,
          Price: price,
          Quantity: quantity,
          Category: category,
          imageUrl: imageUrl || null,
          uid: uid, // Link the product to the current user's UID
        };

        await addDoc(collection(db, 'ProductList'), newProduct);
        Alert.alert('Success', 'Product added successfully');
      }

      // Reset the form after adding or updating the product
      setName('');
      setDescription('');
      setPrice('');
      setQuantity('');
      setCategory('');
      setImage(null);
    } catch (error) {
      Alert.alert('Error', 'Failed to add/update product');
      console.error("Error adding product:", error);
    }
  };

  const renderProduct = ({ item }) => (
    <View style={styles.productCard}>
      {item.imageUrl && <Image source={{ uri: item.imageUrl }} style={styles.productImage} />}
      <Text style={styles.productTitle}>{item.name}</Text>
      <Text style={styles.productPrice}>Rs {item.Price}</Text>
      <Text style={styles.productDescription}>{item.Description}</Text>
      <Text style={styles.productCategory}>Category: {item.Category}</Text>
      <Text style={styles.productQuantity}>Quantity: {item.Quantity}</Text>
      <TouchableOpacity style={styles.deleteButton} onPress={() => handleDeleteProduct(item.id)}>
        <Text style={styles.deleteButtonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Add Product</Text>
      <TextInput style={styles.input} placeholder="Product Name" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Product Description" value={description} onChangeText={setDescription} />
      <TextInput style={styles.input} placeholder="Price" value={price} onChangeText={setPrice} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Quantity" value={quantity} onChangeText={setQuantity} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Category" value={category} onChangeText={setCategory} />

      <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
        <Text style={styles.imageButtonText}>{image ? "Change Image" : "Pick Image"}</Text>
      </TouchableOpacity>
      {image && <Image source={{ uri: image }} style={styles.previewImage} />}

      <TouchableOpacity style={styles.addButton} onPress={handleAddProduct}>
        <Text style={styles.addButtonText}>Add Product</Text>
      </TouchableOpacity>

      <Text style={styles.header}>Product List</Text>
      <FlatList 
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={renderProduct}
        ListEmptyComponent={<Text style={styles.noProducts}>No products available.</Text>}
      />
    </View>
  );
};

// ✅ Updated styles object
const styles = StyleSheet.create({
  container: { padding: 20, flex: 1, backgroundColor: '#F5F5F5' },
  header: { fontSize: 22, fontWeight: 'bold', color: '#0097b2', marginBottom: 10, textAlign: 'center' },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#0097b2', borderRadius: 10, padding: 12, marginBottom: 10, fontSize: 16 },
  imageButton: { backgroundColor: '#0097b2', padding: 10, borderRadius: 8, alignItems: 'center', marginBottom: 10 },
  imageButtonText: { color: '#fff', fontSize: 16 },
  previewImage: { width: 100, height: 100, borderRadius: 10, alignSelf: 'center', marginBottom: 10 },
  addButton: { backgroundColor: '#0097b2', padding: 12, borderRadius: 10, alignItems: 'center', marginBottom: 20 },
  addButtonText: { color: '#fff', fontSize: 16 },
  productCard: { backgroundColor: '#fff', padding: 20, marginBottom: 15, borderRadius: 10, elevation: 3 },
  productImage: { width: 100, height: 100, borderRadius: 10, marginBottom: 10 },
  productTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  productPrice: { fontSize: 16, color: '#0097b2' },
  productDescription: { fontSize: 14, color: '#666' },
  productCategory: { fontSize: 14, color: '#999' },
  productQuantity: { fontSize: 14, color: '#333' },
  deleteButton: { backgroundColor: '#d9534f', padding: 10, borderRadius: 8, marginTop: 10 },
  deleteButtonText: { color: '#fff', fontSize: 14 },
  noProducts: { textAlign: 'center', fontSize: 18, color: '#777' },
});

export default VendorProductForm;
