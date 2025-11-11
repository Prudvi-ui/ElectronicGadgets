import React from "react";
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const coupons = [
  {
    id: "1",
    brand: "Harper Collins",
    image: require("../Images/HarperCollins.png"),
    offer: "₹70 OFF",
    daysLeft: "3 DAYS LEFT",
  },
  {
    id: "2",
    brand: "Maple Press",
    image: require("../Images/MaplePress.png"),
    offer: "BUY 1 GET 1 FREE",
    daysLeft: "5 DAYS LEFT",
  },
  {
    id: "3",
    brand: "Hachette Livre",
    image: require("../Images/HachetteLivre.png"),
    offer: "₹50 OFF",
    daysLeft: "12 DAYS LEFT",
  },
  {
    id: "4",
    brand: "Fingerprint",
    image: require("../Images/fingerprint.png"),
    offer: "₹30 OFF",
    daysLeft: "22 DAYS LEFT",
  },
];

const CouponCard = ({ item }) => {
  return (
    <View style={styles.couponContainer}>
      {/* Left Section - Logo */}
      <View style={styles.leftSection}>
        <Image source={item.image} style={styles.brandImage} />
      </View>

      {/* Middle Section - Offer Details */}
      <View style={styles.middleSection}>
        <Text style={styles.brandName}>{item.brand}</Text>
        <Text style={styles.offerText}>{item.offer}</Text>
        <TouchableOpacity style={styles.redeemButton}>
          <Text style={styles.redeemText}>REDEEM</Text>
        </TouchableOpacity>
      </View>

      {/* Right Section - Days Left */}
      <View style={styles.rightSection}>
        <Text style={styles.daysLeft}>{item.daysLeft}</Text>
      </View>
    </View>
  );
};

const MyCouponsScreen = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      {/* <View style={styles.header}>
        <Icon name="arrow-left" size={24} color="orange" />
        <Text style={styles.headerText}>My Coupons</Text>
      </View> */}

      {/* Coupon List */}
      <FlatList
        data={coupons}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CouponCard item={item} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D0D",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  headerText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "orange",
    marginLeft: 10,
  },
  couponContainer: {
    backgroundColor: "#FFF",
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  leftSection: {
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
  },
  brandImage: {
    width: 80,
    height: 80,
    resizeMode: "contain",
    backgroundColor:'gray',borderRadius:15
  },
  middleSection: {
    flex: 1,
    paddingHorizontal: 15,
  },
  brandName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  offerText: {
    fontSize: 14,
    color: "#555",
    marginVertical: 5,
  },
  redeemButton: {
    backgroundColor: "orange",
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 5,
    alignSelf: "flex-start",
  },
  redeemText: {
    color: "white",
    fontWeight: "bold",
  },
  rightSection: {
    justifyContent: "center",
    alignItems: "center",
  },
  daysLeft: {
    fontSize: 12,
    color: "#888",
    fontWeight: "bold",
  },
});

export default MyCouponsScreen;
