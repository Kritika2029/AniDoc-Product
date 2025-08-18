
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import React, { useEffect, useState } from 'react';
import { db } from '../../configs/FirebaseConfig';
import { collection, getDocs } from 'firebase/firestore';
import { useRouter } from 'expo-router';

export default function DoctorList() {
  const router = useRouter();
  const [DoctorList, setDoctorList] = useState([]);

  useEffect(() => {
    GetDoctor();
  }, []);

  const GetDoctor = async () => {
    setDoctorList([]);
    const snapshot = await getDocs(collection(db, 'DoctorList'));
    snapshot.forEach((doc) => {
      setDoctorList((prevList) => [...prevList, doc.data()]);
    });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={DoctorList}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          // 🔥 Entire Card is Clickable (Navigates to Doctor Details)
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: '/doctor-details/',
                params: item, // Pass doctor details
              })
            }
            style={styles.doctorCard}
          >
            {/* Doctor Image */}
            <Image source={{ uri: item?.imageUrl }} style={styles.image} />

            {/* Doctor Details */}
            <View style={styles.textContainer}>
              <Text style={styles.doctorName}>{item?.Name}</Text>
              <Text style={styles.education}>
                {Array.isArray(item?.Education)
                  ? item.Education.join(', ')
                  : item?.Education || 'No Education Details'}
              </Text>
              <Text style={styles.specialties}>{item?.Specialties || 'Specialties Not Available'}</Text>
            </View>

            {/* View Profile Button (Just for UI, Entire Card is Clickable) */}
            <View style={styles.buttonContainer}>
              <Text style={styles.buttonText}>View Profile</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    flex: 1,
    backgroundColor: '#F9F9F9',
    padding: 10,
  },
  doctorCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    marginVertical: 10,
    padding: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 80,
    marginBottom: 10,
    borderWidth: 4,
    borderColor: '#53B175'
  },
  textContainer: {
    alignItems: 'center',
  },
  doctorName: {
    fontFamily: 'Gilroy-Bold',
    fontSize: 20,
    marginBottom: 5,
  },
  education: {
    fontFamily: 'Gilroy-SemiBold',
    fontSize: 16,
    color: '#4F4F4F',
    marginBottom: 5,
  },
  specialties: {
    fontFamily: 'Gilroy-SemiBold',
    fontSize: 16,
    color: '#53B175',
    marginBottom: 10,
  },
  buttonContainer: {
    marginTop: 10,
    backgroundColor: '#53B175',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  buttonText: {
    color: 'white',
    fontFamily: 'Gilroy-Bold',
    fontSize: 16,
  },
});
