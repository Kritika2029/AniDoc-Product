import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import Entypo from '@expo/vector-icons/Entypo';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="shop" 
        options={{
          fontColor: '#53B175',
          title: 'Shop',
          headerShown: false,
          tabBarIcon: ({ color }) => <Entypo name="shop" size={24} color="black" />
        }}
      />
      <Tabs.Screen name="explore" 
      options={{
        title: 'Explore',
        headerShown: false,
        tabBarIcon: ({ color }) => <MaterialIcons name="explore" size={24} color="black" /> 
      }}/>
      <Tabs.Screen name="cart" 
      options={{
        title: 'Cart',
        headerShown: false,
        tabBarIcon: ({ color }) => <Entypo name="shopping-cart" size={24} color="black" /> 
      }}/>
     
      <Tabs.Screen name="doctor"
      options={{
        title: 'Doctor',
        headerShown: false,
        tabBarIcon: ({ color }) => <FontAwesome6 name="user-doctor" size={24} color="black" /> 
      }} />
      <Tabs.Screen name="account" 
      options={{
        title: 'Account',
        headerShown: false,
        tabBarIcon: ({ color }) => <MaterialCommunityIcons name="account" size={24} color="black" /> 
      }}/>
        
        
        
        
        
    </Tabs>
  )
}