import { View, Text,Image, FlatList, TouchableOpacity } from 'react-native'
import React, { useEffect } from 'react'
import {db} from './../../../configs/FirebaseConfig'
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { collection, getDocs } from 'firebase/firestore';

export default function Category() {

    const [categoryList, setCategoryList]=useState([]);
    const [selectedCategory, setSelectedcategory]=useState('Dog')
  
    useEffect(()=>{
        GetCategories();
    },[])
    const GetCategories=async()=>{
        setCategoryList([]);
        const snapshot= await getDocs(collection(db,'Category'));
        snapshot.forEach((doc)=>{
            
            setCategoryList(categoryList=>[...categoryList,doc.data()])
        })
    }

  return (
    <View style={{
        marginTop: 20,

    }}>
      <Text style={{
        fontFamily: 'Gilroy-SemiBold',
        fontSize: 20,
        marginLeft: 15,
      }}>Category</Text>

      <FlatList
        data={categoryList}
        numColumns={2}
        renderItem={({item , index})=>(
            <TouchableOpacity 
                onPress={()=>setSelectedcategory(item.name)}
            style={{
                flex:1
            }}>
                <View style={[styles.container,
                    selectedCategory==item.name&&styles.selectedCategoryContainer]}>
                    <Image source={{uri:item?.imageUrl}}
                    style={{
                        width:100,
                        height:100
                    }}
                    />
                </View>
                {/* <Text style={{
                    fontFamily:'Gilroy-SemiBold',
                    fontSize: 24,
                    textAlign:'Center',
                  
                }}>{item?.name}</Text> */}
            </TouchableOpacity>
        )}
      />
    </View>
  )
}

 const styles = StyleSheet.create({
    container:{
        backgroundColor:'#FAF9F6',
        padding: 15,
        //alignItems: 'center',
        borderWidth:1,
        borderRadius:15,
        borderColor: '#53B175',
        margin: 10
    },
    selectedCategoryContainer:{
        backgroundColor:'#00A19B',
        borderColor:'#000000'
    }
 })