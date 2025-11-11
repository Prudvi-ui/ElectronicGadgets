import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity,StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const EditAddress = () => {
    const navigation = useNavigation();
    const [newAddress, setNewAddress] = useState("2464 Royal Ln. Mesa, New Jersey 45463");
    const [confirmAddress, setConfirmAddress] = useState("2464 Royal Ln. Mesa, New Jersey 45463");

    const handleSave = () => {
        if (newAddress !== confirmAddress) {
            alert("Addresses do not match!");
            return;
        }
        console.log("Address updated:", newAddress);
        navigation.goBack(); // Navigate back after saving
    };

    return (
        <View style={{ flex: 1, backgroundColor: "#0D0D0D", padding: 16 }}>
            <View style={styles.header}>
                <Icon name="arrow-left" size={24} color={"white"} onPress={() => navigation.goBack()} />
                <Text style={styles.headerText}>Edit Address</Text>
                {/* <Icon name="share-variant" size={20} color={"white"} /> */}
            </View>
            {/* New Address Input */}
            <Text style={{ fontSize: 14, fontWeight: "500", marginBottom: 5, color: "white",marginVertical:150 }}>New address</Text>
            <TextInput
                style={{
                    borderWidth: 1,
                    borderColor: "#ccc",
                    borderRadius: 8,
                    padding: 12,
                    marginBottom: 15,
                    backgroundColor: "white"
                }}
                value={newAddress}
                onChangeText={setNewAddress}
            />

            {/* Confirm Address Input */}
            <Text style={{ fontSize: 14, fontWeight: "500", marginBottom: 5, color: "white" }}>Confirm address</Text>
            <TextInput
                style={{
                    borderWidth: 1,
                    borderColor: "#ccc",
                    borderRadius: 8,
                    padding: 12,
                    marginBottom: 20,
                    backgroundColor: "white"

                }}
                value={confirmAddress}
                onChangeText={setConfirmAddress}
            />

            {/* Save Button */}
            <TouchableOpacity
                onPress={handleSave}
                style={{
                    backgroundColor: "white",
                    padding: 15,
                    borderRadius: 8,
                    alignItems: "center",
                    width:'50%',
                    alignSelf:'center'
                }}
            >
                <Text style={{ color: "black", fontSize: 25, fontWeight: "bold", }}>Add</Text>
            </TouchableOpacity>
        </View>
    );
};

export default EditAddress;
const styles = StyleSheet.create({
    header: { flexDirection: "row", alignItems: "center", marginBottom: 10,gap:20 },
    headerText: { fontSize: 18, fontWeight: "bold", color: "white" },
})