import { useLocalSearchParams, useNavigation } from 'expo-router';
import { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import ProductInfo from '../components/info/productinfo'
import AddCart from '../components/addcart'
import { ScrollView } from 'react-native';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/configs/FirebaseConfig';
export default function ProductDetails() {
  const productId = useLocalSearchParams(); // Get the product data
  const navigation=useNavigation();

  useEffect(()=>{
    navigation.setOptions({
        headerTransparent:true,
        headerTitle:''
    })
  }, [])

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log(productId)
    fetchProduct();
  }, []);

  useEffect(() => {
    console.log('PROD:', productId)
  }, [product]);

  const fetchProduct = async () => {
    try {
      const productRef = doc(db, 'ProductList', productId.id); // Reference to the document
      const productSnap = await getDoc(productRef); // Get the document

      if (productSnap.exists()) {
        setProduct({ id: productId.id, data: productSnap.data()}); // Set product data
      } else {
        console.log('No such product!');
      }
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <ActivityIndicator size="large" color="#53B175" style={{ flex: 1 }} />;
  }

  if (!product) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Product not found.</Text>
      </View>
    );
  }

  return (
    <View>
      <ScrollView>
        {/* Product Info */}
        
        <ProductInfo product={product}/>
        
        </ScrollView>


        {/* Add to Cart */}
        {/* <AddCart /> */}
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
  },
  errorText: {
    textAlign: 'center',
    fontSize: 24,
    color: 'red',
  }
})

