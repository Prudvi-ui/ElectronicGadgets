import React, { useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const wishlistData = [
  {
    id: "1",
    name: "Aramika Sheesham Wood 3 Seater Sofa In Honey Oak",
    brand: "Urban",
    price: "₹51,874",
    originalPrice: "₹54,599",
    discount: "25% off",
    rating: "4.3",
    image: require("../Images/watch.png"),
  },
  {
    id: "2",
    name: "Toronto Fabric 3 Seater Sofa In Beige Color",
    brand: "Urban",
    price: "₹63,999",
    rating: "4.0",
    image: require("../Images/earbuds3.png"),
  },
  {
    id: "3",
    name: "Brown Nylon 24 x 60 Inches Machine Made Floor Runner",
    brand: "Stauts",
    price: "₹399",
    rating: "4.0",
    image: require("../Images/earphone1.png"),
  },
  {
    id: "4",
    name: "Andres Fabric RHS Sectional Sofa",
    brand: "Craft",
    price: "₹64,499",
    rating: "2.3",
    image: require("../Images/Powerbanks.png"),
  },
];

const WishlistScreen = () => {
  const [cartItems, setCartItems] = useState(wishlistData);

  const handleDelete = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => navigation.navigate("SingleProduct")}>
    <View style={styles.card}>
      {item.discount && (
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>{item.discount}</Text>
        </View>
      )}
      <Image source={item.image} style={styles.productImage} />
      <View style={styles.details}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.brand}>By {item.brand}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{item.price}</Text>
          {item.originalPrice && <Text style={styles.originalPrice}>{item.originalPrice}</Text>}
        </View>
        <View style={styles.ratingRow}>
          <Icon name="star" size={16} color="gold" />
          <Text style={styles.rating}>{item.rating}</Text>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity style={styles.moveToCart} onPress={() => navigation.navigate("Cart")}>
            <Text style={styles.buttonText}>Move to Cart</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.removeButton} onPress={() => handleDelete(item.id)}>
            <Icon name="trash-can-outline" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList 
        data={cartItems} 
        renderItem={renderItem} 
        keyExtractor={(item) => item.id} 
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212", padding: 16 },
  card: { backgroundColor: "#1E1E1E", borderRadius: 8, padding: 12, marginVertical: 6 },
  discountBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#25A85B",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 5,
  },
  discountText: { color: "white", fontSize: 12, fontWeight: "bold" },
  productImage: { width: "100%", height: 200, borderRadius: 8, resizeMode: "cover" },
  details: { marginTop: 10 },
  productName: { color: "white", fontSize: 16, fontWeight: "bold" },
  brand: { color: "#AAAAAA", fontSize: 14, marginVertical: 3 },
  priceRow: { flexDirection: "row", alignItems: "center" },
  price: { color: "white", fontSize: 16, fontWeight: "bold" },
  originalPrice: { color: "#AAAAAA", fontSize: 14, textDecorationLine: "line-through", marginLeft: 8 },
  ratingRow: { flexDirection: "row", alignItems: "center", marginVertical: 5 },
  rating: { color: "white", fontSize: 14, marginLeft: 4 },
  actions: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
  moveToCart: { backgroundColor: "#2A9D8F", paddingVertical: 8, paddingHorizontal: 12, borderRadius: 6 },
  buttonText: { color: "white", fontSize: 14, fontWeight: "bold" },
  removeButton: { backgroundColor: "#E63946", padding: 10, borderRadius: 6 },
});

export default WishlistScreen;
