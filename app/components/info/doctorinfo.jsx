
// import { View, Text, Image, Pressable, ScrollView, Linking} from 'react-native';
// import React, { useState, useEffect } from 'react';
// import { useNavigation } from '@react-navigation/native';
// import { Ionicons } from '@expo/vector-icons';
// import { doc, getDoc } from 'firebase/firestore';
// import { db } from '../../../configs/FirebaseConfig'; 

// export default function DoctorInfo({ doctor }) {
//   const navigation = useNavigation();
//   const [seeMore, setSeeMore] = useState(true);
//   const [shift, setShift] = useState(null);


  
  

//   return (
//     <ScrollView style={{ flex: 1, backgroundColor: '#F5F5F5' }}>
//       {/* Profile Image */}
//       <View style={{ alignItems: 'center', paddingTop: 20 }}>
//         <Image
//           source={{ uri: doctor?.imageUrl }}
//           style={{
//             width: 140,
//             height: 140,
//             borderRadius: 70,
//             borderWidth: 4,
//             borderColor: '#53B175',
//           }}
//         />
//       </View>

//       {/* Doctor Name */}
//       <Text style={{ fontFamily: 'Gilroy-Bold', fontSize: 26, textAlign: 'center', marginTop: 10 }}>
//         {doctor?.Name}
//       </Text>

//       {/* Shift Section */}
//       <View style={{ backgroundColor: 'white', margin: 20, padding: 15, borderRadius: 10 }}>
//         <Text style={{ fontFamily: 'Gilroy-SemiBold', fontSize: 24, marginTop: 10 }}>
//           Shift: {doctor?.shift}
//         </Text>
//       </View>

//       {/* Doctor Information */}
//       <View style={{ backgroundColor: 'white', margin: 20, padding: 15, borderRadius: 10 }}>
//         <Text style={{ fontFamily: 'Gilroy-Bold', fontSize: 22, marginBottom: 10 }}>{doctor?.Name}</Text>
//         <Text style={{ fontFamily: 'Gilroy-SemiBold', color: '#4F4F4F', fontSize: 16 }}>
//           {seeMore ? doctor?.Description?.slice(0, 150) + '...' : doctor?.Description}
//         </Text>
//         <Pressable onPress={() => setSeeMore(!seeMore)}>
//           <Text style={{ color: '#53B175', marginTop: 5 }}>
//             {seeMore ? 'See More' : 'See Less'}
//           </Text>
//         </Pressable>
//       </View>

//       {/* Education Section */}
//       <View style={{ backgroundColor: 'white', margin: 20, padding: 15, borderRadius: 10 }}>
//         <Text style={{ fontFamily: 'Gilroy-SemiBold', fontSize: 24, marginTop: 10 }}>
//           Education: {doctor?.Education}
//         </Text>
//       </View>

//     </ScrollView>
//   );
// }




import { View, Text, Image, Pressable, ScrollView, Linking } from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../../configs/FirebaseConfig';

export default function DoctorInfo({ doctor }) {
  const navigation = useNavigation();
  const [seeMore, setSeeMore] = useState(true);

  // Function to handle WhatsApp click
  const handleWhatsAppClick = () => {
    const phoneNumber = doctor.whatsappNumber; // Ensure this field exists in your Firestore document
    const message = encodeURIComponent(`Hi  ${doctor.Name}, I need help with...`); // Pre-filled message
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;

    Linking.openURL(whatsappURL).catch((err) =>
      console.error('Failed to open WhatsApp:', err)
    );
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F5F5F5' }}>
      {/* Profile Image */}
      <View style={{ alignItems: 'center', paddingTop: 20 }}>
        <Image
          source={{ uri: doctor?.imageUrl }}
          style={{
            width: 140,
            height: 140,
            borderRadius: 70,
            borderWidth: 4,
            borderColor: '#53B175',
          }}
        />
      </View>

      {/* Doctor Name */}
      <Text style={{ fontFamily: 'Gilroy-Bold', fontSize: 26, textAlign: 'center', marginTop: 10 }}>
        {doctor?.Name}
      </Text>

      {/* Shift Section */}
      <View style={{ backgroundColor: 'white', margin: 20, padding: 15, borderRadius: 10 }}>
        <Text style={{ fontFamily: 'Gilroy-SemiBold', fontSize: 24, marginTop: 10 }}>
          Shift: {doctor?.shift}
        </Text>
      </View>

      {/* Doctor Information */}
      <View style={{ backgroundColor: 'white', margin: 20, padding: 15, borderRadius: 10 }}>
        <Text style={{ fontFamily: 'Gilroy-Bold', fontSize: 22, marginBottom: 10 }}>{doctor?.Name}</Text>
        <Text style={{ fontFamily: 'Gilroy-SemiBold', color: '#4F4F4F', fontSize: 16 }}>
          {seeMore ? doctor?.Description?.slice(0, 150) + '...' : doctor?.Description}
        </Text>
        <Pressable onPress={() => setSeeMore(!seeMore)}>
          <Text style={{ color: '#53B175', marginTop: 5 }}>
            {seeMore ? 'See More' : 'See Less'}
          </Text>
        </Pressable>
      </View>

      {/* Education Section */}
      <View style={{ backgroundColor: 'white', margin: 20, padding: 15, borderRadius: 10 }}>
        <Text style={{ fontFamily: 'Gilroy-SemiBold', fontSize: 24, marginTop: 10 }}>
          Education: {doctor?.Education}
        </Text>
      </View>

      {/* WhatsApp Chat Button */}
      <Pressable
        onPress={handleWhatsAppClick}
        style={{
          backgroundColor: '#53B175',
          padding: 15,
          borderRadius: 10,
          margin: 20,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: 'white', fontFamily: 'Gilroy-Bold', fontSize: 18 }}>
          Chat with Doctor
        </Text>
      </Pressable>
    </ScrollView>
  );
}