import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SecureStore from 'expo-secure-store';
import { ClerkProvider, ClerkLoaded } from '@clerk/clerk-expo';

const tokenCache ={
    async getToken(key) {
      try {
        const item = await SecureStore.getItemAsync(key)
        if (item) {
          console.log(`${key} was used 🔐 \n`)
        } else {
          console.log('No values stored under key: ' + key)
        }
        return item
      } catch (error) {
        console.error('SecureStore get item error: ', error)
        await SecureStore.deleteItemAsync(key)
        return null
      }
    },
    async setToken(key, value) {
      try {
        return SecureStore.setItemAsync(key, value)
      } catch (error) {
        return 
      }
    },
  }
export default function RootLayout() {
const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY

  useFonts({
    'Gilroy-Black': require('../assets/fonts/Gilroy-Black.ttf'),
    'Gilroy-Bold': require('../assets/fonts/Gilroy-Bold.ttf'),
    'Gilroy-Heavy': require('../assets/fonts/Gilroy-Heavy.ttf'),
    'Gilroy-Light': require('../assets/fonts/Gilroy-Light.ttf'),
    'Gilroy-Medium': require('../assets/fonts/Gilroy-Medium.ttf'),
    'Gilroy-Regular': require('../assets/fonts/Gilroy-Regular.ttf'),
    'Gilroy-SemiBold': require('../assets/fonts/Gilroy-SemiBold.ttf'),
    'Gilroy-Thin': require('../assets/fonts/Gilroy-Thin.ttf'),
  })
  return (
      <Stack>
         <Stack.Screen name="index" 
        options={{
          headerShown: false
        }}
        />
        <Stack.Screen name="login/index" 
        options={{
          headerShown: false
        }}
        /> 
        <Stack.Screen name="(tabs)" 
        options={{
          headerShown: false
        }}
        />
        <Stack.Screen name="shop" 
        options={{
          headerShown: false
        }}
        />
      </Stack>
    
  );
}
