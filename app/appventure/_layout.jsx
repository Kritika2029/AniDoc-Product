import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import Entypo from '@expo/vector-icons/Entypo';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="list" 
        options={{
          // fontColor: '#53B175',
          title: 'List',
          headerShown: false,
          tabBarIcon: ({ color }) => <Entypo name="list" size={24} color="black" />
        }}
      />
         
      <Tabs.Screen name="account" 
      options={{
        title: 'Account',
        headerShown: false,
        tabBarIcon: ({ color }) => <MaterialCommunityIcons name="account" size={24} color="black" /> 
      }}/>
        
    </Tabs>
  )
}