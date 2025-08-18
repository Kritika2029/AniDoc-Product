

import { View, TextInput, TouchableOpacity, ScrollView, Text } from 'react-native';
import React, { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import ProductList from '../components/Home/productlist';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../configs/FirebaseConfig';

export default function Shop() {
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]); // Store all products
  const [filteredProducts, setFilteredProducts] = useState([]); // Store filtered products
  const [loading, setLoading] = useState(true); // Track loading state
  const [noResults, setNoResults] = useState(false); // Track no search results

  // 🔹 Fetch products from Firestore
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'ProductList'));
        const productData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setProducts(productData);
        setFilteredProducts(productData); // Initially show all products
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // 🔹 Handle Search: Show only matching products
  const handleSearch = (text) => {
    setSearchQuery(text);
    
    if (text.trim() === '') {
      setFilteredProducts(products); // Show all products if search is empty
      setNoResults(false);
    } else {
      const lowerText = text.toLowerCase();
      
      const filtered = products.filter((product) =>
        product.name?.toLowerCase().includes(lowerText) // Only show matching products
      );

      setFilteredProducts(filtered);
      setNoResults(filtered.length === 0);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView>
        <View style={{ padding: 25 }}>
          {/* 🔹 Search Box */}
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search Product"
              value={searchQuery}
              onChangeText={handleSearch} // Calls function on every keystroke
            />
            <TouchableOpacity style={styles.searchButton} onPress={() => handleSearch(searchQuery)}>
              <Ionicons name="search-outline" size={24} color="#53B175" />
            </TouchableOpacity>
          </View>

          {/* 🔹 Loading State */}
          {loading && <Text>Loading products...</Text>}
          {!loading && products.length === 0 && <Text>No products available</Text>}

          {/* 🔹 No Products Found Message */}
          {noResults && <Text style={styles.noResultsText}>No products found</Text>}

          {/* 🔹 Show Filtered Products Only */}
          {!noResults && <ProductList products={filteredProducts} />}
        </View>
      </ScrollView>
    </View>
  );
}

// 🔹 Styles
const styles = {
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fafafa',
    borderRadius: 30,
    paddingHorizontal: 15,
    marginBottom: 10,
    width: '100%',
    height: 50,
    borderWidth: 2,
    borderColor: '#53B175',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  searchButton: {
    backgroundColor: '#fafafa',
    padding: 10,
    marginLeft: 50,
    borderRadius: 40,
  },
  noResultsText: {
    textAlign: 'center',
    fontSize: 16,
    color: 'red',
    marginTop: 10,
  },
};

