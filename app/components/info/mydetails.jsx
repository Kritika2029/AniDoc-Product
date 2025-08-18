import { View, Text, Pressable } from 'react-native';
import React, { useEffect, useState } from 'react';
import { auth } from '../../../configs/FirebaseConfig'; // Import Firebase Auth
import { useNavigation, useRouter } from 'expo-router';

export default function MyDetails() {
  const [user, setUser] = useState(null);
  const router = useRouter();
  const navigation = useNavigation();



  useEffect(() => {
      navigation.setOptions({
        // headerShown: true,
        headerTransparent: true,
        headerTitle:''
      });
    }, [navigation]);

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      setUser({
        name: currentUser.displayName || "No Name Provided", // Name may be null if not set
        email: currentUser.email,
      });
    }
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Details</Text>

      {/* Name Box */}
      {user ? (
        <>
          <View style={styles.infoBox}>
            <Text style={styles.label}>👤 Name</Text>
            <Text style={styles.infoText}>{user.name}</Text>
          </View>

          {/* Email Box */}
          <View style={styles.infoBox}>
            <Text style={styles.label}>📧 Email</Text>
            <Text style={styles.infoText}>{user.email}</Text>
          </View>
        </>
      ) : (
        <Text>Loading user details...</Text>
      )}

      {/* Back Button */}
      <Pressable style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Go Back</Text>
      </Pressable>
    </View>
  );
}

// Styles
const styles = {
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    alignItems: 'center',
  },
  infoBox: {
    width: '90%',
    backgroundColor: '#FFFFFF',
    borderColor: '#53B175',
    borderWidth: 2,
    borderRadius: 10,  // Rounded rectangle
    padding: 15,
    marginBottom: 15,  // Space between Name & Email
    // alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,  // Shadow for Android
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#53B175',
    marginBottom: 5,
  },
  infoText: {
    fontSize: 16,
    color: '#333',
  },
  button: {
    marginTop: 30,
    padding: 12,
    backgroundColor: '#53B175',
    borderRadius: 8,
    width: '90%',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
  },
};


