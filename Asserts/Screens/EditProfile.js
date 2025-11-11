import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { Picker } from '@react-native-picker/picker'; // Install: npm install @react-native-picker/picker

const EditProfileScreen = ({navigation}) => {
    const [name, setName] = useState('Jacob Jones');
    const [email, setEmail] = useState('Jacob999@example.com');
    const [phone, setPhone] = useState('(405) 555-0128');
    const [selectedCountryCode, setSelectedCountryCode] = useState('+1');

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={()=>navigation.goBack()}>
                <Icon name="arrow-left" size={24} color="white" />
                </TouchableOpacity>
                <Text style={styles.title}>Edit Profile</Text>
                <View style={{ width: 24 }} /> {/* Placeholder for alignment */}
            </View>

            {/* Input Fields */}
            <View style={styles.inputContainer}>
                <Text style={styles.label}>First name</Text>
                <TextInput style={styles.input} value={name} onChangeText={setName} />

                <Text style={styles.label}>Email address</Text>
                <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" />

                <Text style={styles.label}>Phone Number</Text>
                <View style={styles.phoneContainer}>
                    <Picker
                        selectedValue={selectedCountryCode}
                        style={styles.picker}
                        onValueChange={(itemValue) => setSelectedCountryCode(itemValue)}
                    >
                        <Picker.Item label="+1" value="+1" />
                        <Picker.Item label="+91" value="+91" />
                        <Picker.Item label="+44" value="+44" />
                    </Picker>
                    <TextInput
                        style={[styles.input, { flex: 1 }]}
                        value={phone}
                        onChangeText={setPhone}
                        keyboardType="phone-pad"
                    />
                </View>
                <View style={{alignItems:'center',alignSelf:'center',top:20}}>
                <TouchableOpacity style={styles.buyNowButton}>
                    <Text style={styles.buyNowText}>Save</Text>
                </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

// Styles
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0D0D0D', padding: 20 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
    title: { fontSize: 20, fontWeight: 'bold',color:'white' },
    inputContainer: { width: '100%' },
    label: { fontSize: 14, color: 'white', marginBottom: 5 },
    input: {
        backgroundColor: '#f8f8f8',
        padding: 12,
        borderRadius: 10,
        marginBottom: 15,
        fontSize: 16,
    },
    buyNowButton: {
        backgroundColor: "green",
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 8,
        marginTop: 10,
        alignSelf: "flex-start",
    },
    buyNowText: {
        color: "white",
        fontSize: 14,
      },
    phoneContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f8f8f8', borderRadius: 10 },
    picker: { width: 80, height: 50 },
});

export default EditProfileScreen;
