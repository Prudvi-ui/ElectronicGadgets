import React from 'react';
import { View, Text, Image, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const MyProfile = ({navigation}) => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={()=>navigation.goBack()}>
        <Icon name="arrow-left" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>My Profile</Text>
        <Icon name="pencil" size={24} color="white" onPress={()=>navigation.navigate("EditProfile")} />
      </View>

      {/* Profile Image */}
      <View style={styles.profileContainer}>
        <Image
          source={require('../Images/Profile1.png')} // Replace with actual image
          style={styles.profileImage}
        />
        <TouchableOpacity style={styles.cameraIcon}>
          <Icon name="camera" size={18} color="black" />
        </TouchableOpacity>
      </View>

      {/* Profile Fields */}
      <View style={styles.infoContainer}>
        <Text style={styles.label}>Name</Text>
        <TextInput style={styles.input} value="Jenny Wilson" editable={false} />

        <Text style={styles.label}>Email</Text>
        <TextInput style={styles.input} value="willie.jennings@example.com" editable={false} />

        <Text style={styles.label}>Phone Number</Text>
        <TextInput style={styles.input} value="(208) 555-0112" editable={false} />
      </View>
    </View>
  );
};

// Styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D0D0D', padding: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 20, fontWeight: 'bold',color:'white' },
  profileContainer: { alignItems: 'center', marginBottom: 20 },
  profileImage: { width: 100, height: 100, borderRadius: 50 },
  cameraIcon: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: '#fff',
    padding: 6,
    borderRadius: 15,
    elevation: 3,
  },
  infoContainer: { width: '100%' },
  label: { fontSize: 14, color: 'gray', marginBottom: 5 ,color:'white'},
  input: {
    backgroundColor: '#f8f8f8',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default MyProfile;
