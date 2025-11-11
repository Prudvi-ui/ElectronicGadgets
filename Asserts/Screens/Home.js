import React,{useState} from "react";
import { View, Text, TextInput, Image, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const categories = [
  { id: "1", name: "Watch", image: require("../Images/earbuds3.png") },
  { id: "2", name: "LapTops", image: require("../Images/Laptop1.png") },
  { id: "3", name: "Ear Buds", image: require("../Images/earbuds3.png") },
];

const trendingProducts = [
  {
    id: "1",
    name: "EarBuds",
    brand: "OnePluse",
    rating: "2.3",
    price: "₹2779",
    image: require("../Images/earbuds3.png"),
  },
];

const FurnitureApp = ({navigation}) => {
  const [favorites, setFavorites] = useState({});

  const toggleFavorite = (id) => {
    setFavorites((prevFavorites) => ({
      ...prevFavorites,
      [id]: !prevFavorites[id],
    }));
  };
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Icon name="menu" size={24} color="white" />
        <Text style={styles.headerTitle}>Find your{"\n"}Perfect Gadgets</Text>
        <View style={styles.headerIcons}>
        <Icon name="magnify" size={24} color="white" style={styles.iconMargin}/>
          <Icon name="heart-outline" size={24} color="white" style={styles.iconMargin}/>
          <Icon name="bell" size={24} color="white" style={styles.iconMargin} onPress={()=>navigation.navigate("Notification")} />
        </View>
      </View>

      {/* Search Bar */}
      {/* <TouchableOpacity onPress={()=>navigation.navigate("Search")}>
      <View style={styles.searchBar}>
        <TextInput placeholder="Search Furniture Product" placeholderTextColor="gray" style={styles.searchInput} />
      </View>
      </TouchableOpacity> */}

      {/* Categories */}
      <Text style={styles.trendingTitle}>Categories</Text>
      <FlatList
        horizontal={true}
        data={categories}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.categoryItem} onPress={()=>navigation.navigate("Products")}>
            <Image source={item.image} style={styles.categoryImage} />
            <Text style={styles.categoryText}>{item.name}</Text>
          </TouchableOpacity>
           
        )}
        contentContainerStyle={styles.categoryList}
        showsHorizontalScrollIndicator={false}
      />
      <TouchableOpacity onPress={()=>navigation.navigate("Categories")}>
      <View style={{flexDirection:'row',alignItems:'center',justifyContent:"flex-end"}}>
      <Text style={styles.trendingTitle}>
        See More
      </Text>
      <Icon name="chevron-right" size={30} color="white" />
      </View>
      </TouchableOpacity>
      {/* Deals Section */}
      <View style={styles.dealsSection}>
        <View style={styles.dealsTextContainer}>
          <Text style={styles.dealsTitle}>25% Deals Today</Text>
          <Text style={styles.dealsSubtitle}>Get discount for every order, only valid for today</Text>
        </View>
        <Image source={require("../Images/earphone1.png")} style={styles.dealsImage} />
        <TouchableOpacity style={styles.buyNowButton}>
          <Text style={styles.buyNowText}>Buy Now</Text>
        </TouchableOpacity>
      </View>

      {/* Trending Products */}
      <Text style={styles.trendingTitle}>Trending Products</Text>
      <FlatList
        data={trendingProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.productCard}>
            <Image source={item.image} style={styles.productImage} />
            <View style={styles.productDetails}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productBrand}>{item.brand}</Text>
              <View style={styles.ratingContainer}>
                <Icon name="star" size={14} color="gold" />
                <Text style={styles.ratingText}>{item.rating}</Text>
              </View>
              <Text style={styles.productPrice}>{item.price}</Text>
            </View>
            <TouchableOpacity onPress={() => toggleFavorite(item.id)}>
              <Icon
                name={favorites[item.id] ? "heart" : "heart-outline"}
                size={30}
                color={favorites[item.id] ? "red" : "white"}
              />
            </TouchableOpacity>     
              </View>
        )}
        contentContainerStyle={styles.productList}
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
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 40,
    bottom:30
  },
  headerTitle: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },
  headerIcons: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconMargin: {
    marginLeft: 15,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    borderRadius: 10,
    padding: 10,
    marginVertical: 15,
  },
 
  categoryList: {
  },
  categoryItem: {
     padding: 15, borderRadius: 10, alignItems: "center", marginRight: 10,height:"70%",
  },
  categoryImage: { width: 100, height: 120, resizeMode: "contain" },
  categoryText: { fontSize: 14,color:'white',fontWeight:'bold' },

  dealsSection: {
    backgroundColor: "#1A1A1A",
    borderRadius: 15,
    padding: 20,
    position: "relative",
  },
  dealsTextContainer: {
    width: "60%",
  },
  dealsTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  dealsSubtitle: {
    color: "gray",
    fontSize: 12,
    marginVertical: 5,
  },
  dealsImage: {
    width: 100,
    height: 100,
    position: "absolute",
    right: 10,
    bottom: 10,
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
  trendingTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 15,
  },
  productList: {
    paddingBottom: 20,
  },
  productCard: {
    flexDirection: "row",
    backgroundColor: "#1A1A1A",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
  },
  productImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
  },
  productDetails: {
    flex: 1,
    marginLeft: 10,
  },
  productName: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
  },
  productBrand: {
    color: "gray",
    fontSize: 12,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  ratingText: {
    color: "white",
    fontSize: 12,
    marginLeft: 5,
  },
  productPrice: {
    color: "green",
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 5,
  },
});

export default FurnitureApp;
