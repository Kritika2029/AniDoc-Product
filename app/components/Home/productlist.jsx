// import { View, Text,Image, FlatList, TouchableOpacity } from 'react-native'
// import React, { useEffect } from 'react'
// import {db} from './../../../configs/FirebaseConfig'
// import { useState } from 'react';
// import { StyleSheet } from 'react-native';
// import { collection, getDocs } from 'firebase/firestore';
// import {useRouter} from 'expo-router'


// export default function ProductList({product}) {
//     const router=useRouter();
//     const [ProductList, setProductList]= useState([]);
//     const [selectedProductList, setSelectedproductList]=useState()

//     useEffect(()=>{
//             GetProducts();
//         },[])
//         const GetProducts=async()=>{
//             setProductList([]);
//             const snapshot= await getDocs(collection(db,'ProductList'));
//             snapshot.forEach((doc)=>{
                
//                 setProductList(ProductList=>[...ProductList,doc.data()])
//             })
//         }
//   return (
//       <TouchableOpacity 
//       onPress={()=>router.push({
//         pathname:'/product-details',
//         params:item
//       })}
//       style={{
//           marginTop: 20,
  
//       }}>
//         <Text style={{
//           fontFamily: 'Gilroy-SemiBold',
//           fontSize: 20,
//           marginLeft: 15,
//         }}></Text>
  
//         <FlatList
//           data={ProductList}
//           numColumns={2}
//           renderItem={({item , index})=>(
//               <TouchableOpacity 
//                   onPress={()=>setSelectedproductList(item.name)}
//               style={{
//                   flex:1
//               }}>
//                   <View style={[styles.container,
//                       selectedProductList==item.name&&styles.selectedProductListContainer]}>
//                       <Image source={{uri:item?.imageUrl}}
//                       style={{
//                           width:100,
//                           height:150
//                       }}
//                       />
//                   </View>
//                   <Text style={{
//                       fontFamily:'Gilroy-SemiBold',
//                       fontSize: 12,
//                       textAlign:'Center',
                    
//                   }}>{item?.name}
//                   {item?.Price}</Text>
//               </TouchableOpacity>
//           )}
//         />
//       </TouchableOpacity>
//     )
//   }
  
//    const styles = StyleSheet.create({
//       container:{
//           backgroundColor:'#FAF9F6',
//           padding: 15,
//           //alignItems: 'center',
//           borderWidth:1,
//           borderRadius:15,
//           borderColor: '#53B175',
//           margin: 10
//       },
//       selectedCategoryContainer:{
//           backgroundColor:'#00A19B',
//           borderColor:'#000000'
//       }
//    })




// import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
// import React, { useEffect, useState } from 'react';
// import { db } from '../../../configs/FirebaseConfig';
// import { collection, getDocs } from 'firebase/firestore';
// import { useRouter } from 'expo-router';

// export default function ProductList() {
//   const router = useRouter();
//   const [ProductList, setProductList] = useState([]);
//   const [selectedProductList, setSelectedProductList] = useState();

//   useEffect(() => {
//     GetProducts();
//   }, []);

//   const GetProducts = async () => {
//     setProductList([]);
//     const snapshot = await getDocs(collection(db, 'ProductList'));
//     snapshot.forEach((doc) => {
//       setProductList((ProductList) => [...ProductList, doc.data()]);
//     });
//   };

//   return (
//     <View>
//       <FlatList
//         data={ProductList}
//         numColumns={2}
//         renderItem={({ item }) => (
//           <TouchableOpacity
//             onPress={() => router.push({
//               pathname: '/product-details/',
//               params: item // Pass item correctly
//             })}
//             style={styles.productContainer}
//           >
//             <View style={[styles.container, selectedProductList === item.name && styles.selectedProductListContainer]}>
//               <Image source={{ uri: item?.imageUrl }} style={styles.image} />
//             </View>
//             <Text style={styles.productName}>{item?.name}  {item?.Price}</Text>
//           </TouchableOpacity>
//         )}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: '#FAF9F6',
//     padding: 15,
//     borderWidth: 1,
//     borderRadius: 15,
//     borderColor: '#53B175',
//     margin: 10
//   },
//   productContainer: {
//     flex: 1
//   },
//   image: {
//     width: 100,
//     height: 150
//   },
//   productName: {
//     fontFamily: 'Gilroy-SemiBold',
//     fontSize: 12,
//     textAlign: 'center',
//   }
// });


import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import React, { useEffect, useState } from 'react';
import { db } from '../../../configs/FirebaseConfig';
import { collection, getDocs } from 'firebase/firestore';
import { useRouter } from 'expo-router';

export default function ProductList() {
  const router = useRouter();
  const [ProductList, setProductList] = useState([]);

  useEffect(() => {
    GetProducts();
  }, []);
  
  useEffect(() => {
    console.log(ProductList)

  }, [ProductList])

  const GetProducts = async () => {
    setProductList([]);
    const snapshot = await getDocs(collection(db, 'ProductList'));
    snapshot.forEach((doc) => {
      setProductList((prevList) => [...prevList, {
        id: doc.id,
        data: doc.data()
      }]);
    });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={ProductList}
        numColumns={2}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          // 🔥 Entire Card Clickable (Navigates to product-details)
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: '/product-details/',
                params: item, // Pass product details
              })
            }
            style={styles.productCard}
          >
            {/* Product Image */}
            <Image source={{ uri: item?.data?.imageUrl }} style={styles.image} />

            {/* Product Details */}
            <Text style={styles.productName}>{item?.data?.name}</Text>
            <Text style={styles.productDetails}>{item?.data?.size}</Text>
            <Text style={styles.productPrice}>Rs {item?.data?.Price}</Text>
          </TouchableOpacity>
        )}
      />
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
    maxWidth: '70%', // Ensures proper spacing for 2 columns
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
});

