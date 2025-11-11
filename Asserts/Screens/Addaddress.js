import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const AddAddress = ({navigation}) => {
  const [selectedCountry, setSelectedCountry] = useState("Poland");
  const [selectedCity, setSelectedCity] = useState("Warszawa");
  const [formData, setFormData] = useState({
    addressTitle: "",
    firstName: "John",
    lastName: "Joe",
    phone: "(239) 555-0108",
    address: "Towarowa 3, 00-811 Warszawa, Poland"
  });

  const countries = [{ label: "Poland", value: "Poland" }, { label: "Tanuku", value: "Tanuku" }];
  const cities = [{ label: "Warszawa", value: "Warszawa" }];

  const onSubmit = () => {
    console.log("Address Data:", { ...formData, selectedCountry, selectedCity });
  };

  const handleInputChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  return (
    <ScrollView contentContainerStyle={{flex:1, padding: 20, backgroundColor: "#0D0D0D" }}>
      {/* Address Title */}
       <View style={{flexDirection: "row", alignItems: "center", marginBottom: 10 ,gap:20}}>
                      <Icon name="arrow-left" size={24} color={"white"} onPress={() => navigation.goBack()} />
                      <Text style={{fontSize: 18, fontWeight: "bold", color: "white"}}>Address</Text>
                      {/* <Icon name="share-variant" size={20} color={"white"} /> */}
                  </View>
      <TextInput
        style={{ borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 12, backgroundColor: "white" }}
        placeholder="Address Title*"
        value={formData.addressTitle}
        onChangeText={(value) => handleInputChange("addressTitle", value)}
      />
      
      {/* First Name */}
      <TextInput
        style={{ borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 12 , backgroundColor: "white"}}
        placeholder="Name*"
        value={formData.firstName}
        onChangeText={(value) => handleInputChange("firstName", value)}
      />
      
      {/* Last Name */}
      <TextInput
        style={{ borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 12 , backgroundColor: "white"}}
        placeholder="Surname*"
        value={formData.lastName}
        onChangeText={(value) => handleInputChange("lastName", value)}
      />
      
      {/* Phone Number */}
      <TextInput
        style={{ borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 12, backgroundColor: "white" }}
        placeholder="Phone*"
        keyboardType="phone-pad"
        value={formData.phone}
        onChangeText={(value) => handleInputChange("phone", value)}
      />

      {/* Dropdowns */}
      <Dropdown
        data={countries}
        labelField="label"
        valueField="value"
        value={selectedCountry}
        onChange={(item) => setSelectedCountry(item.value)}
        style={{ borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 12, backgroundColor: "white" }}
      />
      <Dropdown
        data={cities}
        labelField="label"
        valueField="value"
        value={selectedCity}
        onChange={(item) => setSelectedCity(item.value)}
        style={{ borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 12, backgroundColor: "white" }}
      />

      {/* Address Textarea */}
      <TextInput
        style={{ borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, height: 80, textAlignVertical: "top", marginBottom: 20 , backgroundColor: "white"}}
        placeholder="Address*"
        multiline
        value={formData.address}
        onChangeText={(value) => handleInputChange("address", value)}
      />

      {/* Submit Button */}
      <TouchableOpacity
        onPress={onSubmit}
        style={{ backgroundColor: "white", padding: 15, borderRadius: 8, alignItems: "center",width:"50%",alignSelf:'center' }}
      >
        <Text style={{ color: "black", fontSize: 16, fontWeight: "bold" }}>Add Address</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default AddAddress;
