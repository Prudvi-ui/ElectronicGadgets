import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, FlatList, StyleSheet, ScrollView } from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

// Initial cart values
const cartvalues = [
  {
    id: "1",
    name: "earbuds",
    color: "Blue",
    material: "Fabric",
    weight: "53 kg",
    image: require("../Images/earbuds2.png"),
    mrp: 47000,
    discount: 23653,
    price: 46499,
    quantity: 2,
  },
  {
    id: "2",
    name: "pendrives",
    color: "Silver",
    material: "Aluminum",
    weight: "1 kg",
    image: require("../Images/pendrives1.png"),
    mrp: 10000,
    discount: 1500,
    price: 8500,
    quantity: 1,
  },
];

const addresses = [
  { id: "home", type: "Home", address: "8502 Preston Rd. Inglewood, Maine 98380" },
  { id: "shipping", type: "Shipping Address", address: "6391 Elgin St. Celina, Delaware" },
];

const CartScreen = ({ navigation }) => {
  const [cartItems, setCartItems] = useState(cartvalues);

  const handleIncrease = (id) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const handleDecrease = (id) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item
    ));
  };

  const handleDelete = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const calculateTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={{ flexDirection: "column-reverse", alignItems: 'center', gap: 10 }}>
        <View style={styles.qtyContainer}>
          <TouchableOpacity onPress={() => handleDecrease(item.id)} style={styles.qtyButton}>
            <Icon name="minus" size={16} color="#374151" />
          </TouchableOpacity>
          <Text style={styles.qtyNumber}>{item.quantity}</Text>
          <TouchableOpacity onPress={() => handleIncrease(item.id)} style={styles.qtyButton}>
            <Icon name="plus" size={16} color="#374151" />
          </TouchableOpacity>
        </View>
        <Image source={item.image} style={styles.image} />
      </View>
      <View style={styles.details}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.info}>Color: {item.color}</Text>
        <Text style={styles.info}>Material: {item.material}</Text>
        <Text style={styles.info}>Weight: {item.weight}</Text>
        <Text style={styles.mrp}>MRP ₹{item.mrp}</Text>
        <Text style={styles.discount}>Retail Discount -₹{item.discount}</Text>
        <Text style={styles.shipping}>Shipping Charge FREE</Text>
        <Text style={styles.price}>Item Price ₹{item.price}</Text>
        <View style={styles.actions}>
          <TouchableOpacity>
            <Text style={{ fontWeight: "bold", fontSize: 12, color: 'pink' }}>Move to Wishlist</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleDelete(item.id)}>
            <Text style={styles.actionText}>Remove</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Icon name="arrow-left" size={24} color={"white"} onPress={() => navigation.goBack()} />
        <Text style={styles.headerText}>My Cart</Text>
        <Icon name="share-variant" size={20} color={"white"} />
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Delivery Info */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Text style={styles.addressTitle}>Address</Text>
          <TouchableOpacity onPress={() => navigation.navigate('AddAddress')}>
            <Icon name="plus-circle" size={20} color="white" />
          </TouchableOpacity>
        </View>
        {addresses.map((item) => (
          <View key={item.id} style={styles.addressCard}>
            <View style={styles.addressRow}>
              <Icon name="home-map-marker" size={22} color="#374151" />
              <Text style={styles.addressType}>{item.type}</Text>
              <TouchableOpacity onPress={() => navigation.navigate('EditAddress')}>
                <Icon name="pencil" size={20} color="black" />
              </TouchableOpacity>
            </View>
            <Text style={styles.addressText}>{item.address}</Text>
          </View>
        ))}

        {/* Apply Coupon */}
        <TouchableOpacity style={styles.couponButton} onPress={() => navigation.navigate('Coupons')} >
          <Text style={styles.couponText}>Apply Coupon</Text>
          <Icon name="chevron-right" size={20} />
        </TouchableOpacity>

        {/* Cart Items List */}
        <View style={{ flexGrow: 1 }}>
          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            scrollEnabled={false}
          />
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.totalPrice}>
            ₹{calculateTotalPrice()} <Text style={styles.strikethrough}>₹67,762</Text>
          </Text>
          <TouchableOpacity style={styles.payButton} onPress={()=>navigation.navigate("Payment")} >
            <Text style={styles.payButtonText}>Proceed to Pay</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {  flex:1,backgroundColor: "#0D0D0D", padding: 16 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  headerText: { fontSize: 18, fontWeight: "bold", color: "white" },
  deliverySection: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  deliveryLabel: { color: "white" },
  deliveryName: { fontWeight: "bold", fontSize: 16, color: 'white' },
  deliveryAddress: { color: "white" },
  changeText: { color: "green", fontWeight: "bold" },
  couponButton: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 12, backgroundColor: "#f5f5f5", borderRadius: 8, marginBottom: 10 },
  couponText: { fontSize: 16, fontWeight: "bold", color: 'black' },
  card: { flexDirection: "row", backgroundColor: "#111", padding: 12, borderRadius: 8, marginBottom: 10, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 8, elevation: 3 },
  image: { width: 120, height: 80, borderRadius: 8 },
  details: { flex: 1, marginLeft: 10 },
  productName: { fontWeight: "bold", fontSize: 14, color: 'white' },
  info: { color: "white", fontSize: 12 },
  qtyContainer: { flexDirection: "row", alignItems: "center" },
  qtyButton: { width: 28, height: 28, borderRadius: 14, backgroundColor: "#F3F4F6", alignItems: "center", justifyContent: "center", marginHorizontal: 5 },
  qtyNumber: { fontSize: 16, fontWeight: "bold", color: 'white' },
  price: { fontSize: 14, fontWeight: "bold", color: "white" },
  actions: { flexDirection: "row", justifyContent: "space-between", marginTop: 8 },
  actionText: { color: "red", fontWeight: "bold", fontSize: 12 },
  footer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "#fff", padding: 12, marginTop: 10,marginBottom:90,borderRadius:15 },
  payButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },  totalPrice: { fontSize: 18, fontWeight: "bold" },
  strikethrough: { textDecorationLine: "line-through", color: "gray", fontSize: 14 },
  payButton: { backgroundColor: "green", paddingVertical: 10, paddingHorizontal: 20, borderRadius: 6 },
  payButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  mrp: { color: "white" },
  discount: { color: "white" },
  shipping: { color: "white" },
  addressTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 5,
    color:'white'
},
addressCard: {
    backgroundColor: "#F9FAFB",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
},
addressRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
},
addressType: {
    fontSize: 16,
    fontWeight: "bold",
    flex: 1,
    marginLeft: 8,
},
addressText: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 5,
},
});
export default CartScreen;
