import React from "react";
import { View, Text, TextInput, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";


const RecentlyViewed = [
    {
        id: "1",
        name: "Magellan Solid Wood 2 Door Wardrobe Finish",
        brand: "Urban",
        price: "₹ 38,947",
        rating: 4.0,
        image: require("../Images/Furniture.png"), // Replace with actual image
    },
    {
        id: "2",
        name: "Ingrid Fabric Chair in Dark Grey Finish 1 Chair",
        brand: "Urban",
        price: "₹ 600",
        oldPrice: "₹ 800",
        rating: 2.5,
        discount: "20% off",
        image: require("../Images/sofa1.png"), // Replace with actual image
    },
];

const TrendingCategories = [
    "2 Seater dining table set",
    "Shoes cabinets",
    "TV units",
    "Centre tables",
    "Office chair",
    "Sofa",
    "Study tables",
];

const FurnitureScreen = ({navigation}) => {
    return (
        <View style={styles.container}>
            <View style={{flexDirection:'row',alignItems:"center",gap:20}}>
            {/* Search Bar */}<TouchableOpacity onPress={() => navigation.goBack()}>
                      <Icon name="arrow-left" size={30} color="white" style={styles.iconMargin} />
                      </TouchableOpacity>
            <View style={styles.searchContainer}>
                <Icon name="magnify" size={24} color="#fff" />
                <TextInput
                    placeholder="Search Furniture Product"
                    placeholderTextColor="#888"
                    style={styles.searchInput}
                />
                <Icon name="microphone" size={24} color="#fff" />
            </View>
            </View>

            {/* Recently Viewed */}
            <Text style={styles.sectionTitle}>Recently Viewed</Text>
            <FlatList
                data={RecentlyViewed}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Image source={item.image} style={styles.productImage} />
                        <View style={styles.cardDetails}>
                            <Text style={styles.productName}>{item.name}</Text>
                            <Text style={styles.brand}>By {item.brand}</Text>
                            <View style={styles.ratingContainer}>
                                <Icon name="star" size={14} color="gold" />
                                <Text style={styles.ratingText}>{item.rating}</Text>
                            </View>
                            <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
                                <Text style={styles.price}>{item.price}</Text>
                                {item.oldPrice && <Text style={styles.oldPrice}>{item.oldPrice}</Text>}
                                {item.discount && <Text style={styles.discount}>{item.discount}</Text>}
                            </View>
                        </View>
                    </View>
                )}
                contentContainerStyle={{ paddingBottom: 5 }} // Reduce bottom padding
            />


            {/* Trending Section */}
            <Text style={styles.sectionTitle}>Trending</Text>
            <View style={styles.trendingContainer}>
                {TrendingCategories.map((category, index) => (
                    <TouchableOpacity key={index} style={styles.trendingButton}>
                        <Text style={styles.trendingText}>{category}</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0d0d0d",
        padding: 15,
    },
    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#1e1e1e",
        borderRadius: 10,
        // paddingHorizontal: 10,
        // paddingVertical: 8,
        width:"80%",
        padding:10
    },
    searchInput: {
        flex: 1,
        color: "#fff",
        paddingLeft: 10,
    },
    sectionTitle: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 5, // Reduce space between sections
        marginBottom: 10,
      },
      
    card: {
        flexDirection: "row",
        backgroundColor: "#1e1e1e",
        borderRadius: 10,
        padding: 10,
        marginBottom: 10,
    },
    productImage: {
        width: 80,
        height: 80,
        borderRadius: 10,
    },
    cardDetails: {
        marginLeft: 10,
        flex: 1,
    },
    productName: {
        color: "#fff",
        fontSize: 14,
        fontWeight: "bold",
    },
    brand: {
        color: "#888",
        fontSize: 12,
    },
    ratingContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 5,
    },
    ratingText: {
        color: "#fff",
        marginLeft: 5,
        fontSize: 12,
    },
    price: {
        color: "#38c958",
        fontSize: 16,
        fontWeight: "bold",
    },
    oldPrice: {
        color: "#888",
        fontSize: 15,
        textDecorationLine: "line-through",
    },
    discount: {
        color: "#38c958",
        fontSize: 12,
        fontWeight: "bold",
        backgroundColor: "#153f28",
        padding: 4,
        borderRadius: 5,
        marginTop: 5,
        alignSelf: "flex-start",
    },
    trendingContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginTop: 10,
    },
    trendingButton: {
        backgroundColor: "#222",
        padding: 8,
        borderRadius: 10,
        margin: 5,
    },
    trendingText: {
        color: "#fff",
        fontSize: 12,
    },
});

export default FurnitureScreen;
