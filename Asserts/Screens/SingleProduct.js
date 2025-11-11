// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   Image,
//   FlatList,
//   TouchableOpacity,
//   StyleSheet,
// } from "react-native";
// import Icon from "react-native-vector-icons/MaterialCommunityIcons";

// const productData = {
//   name: "Fermin Fabric 3 Seater Sofa In Blue Color",
//   brand: "By Royallock",
//   rating: "5.0",
//   price: "₹46,499",
//   oldPrice: "₹47,000",
//   images: {
//     gray: require("../Images/sofa1.png"),
//     red: require("../Images/sofa2.png"),
//     white: require("../Images/sofa3.png"),
//     brown: require("../Images/sofa4.png"),
//   },
//   colors: [
//     { id: "gray", colorCode: "gray" },
//     { id: "red", colorCode: "red" },
//     { id: "white", colorCode: "white" },
//     { id: "brown", colorCode: "#6D4C41" },
//   ],
// };

// const ProductDetails = ({navigation}) => {
//   const [selectedColor, setSelectedColor] = useState("gray");

//   return (
//     <View style={styles.container}>
//       <View style={styles.header}>
//         <View style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
//           <Icon name="arrow-left" size={24} color="white" onPress={() => navigation.goBack()} />
//           <Text style={styles.headerTitle}>Sofa</Text>
//         </View>
//         </View>
//       {/* Main Product Image */}
      
//         <Image source={productData.images[selectedColor]} style={styles.mainImage} />

//         {/* Thumbnail Image Slider */}
//         <FlatList
//           data={Object.values(productData.images)}
//           horizontal
//           keyExtractor={(item, index) => index.toString()}
//           style={{}}
//           renderItem={({ item }) => (
//             <TouchableOpacity>
//               <Image source={item} style={styles.thumbnailImage} />
//             </TouchableOpacity>
//           )}
//         />

//         {/* Product Info */}
//         <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', bottom: 10 }}>
//           <Text style={styles.productName}>{productData.name}</Text>
//           <Icon name="share-variant-outline" size={30} color="green" />
//         </View>
//         <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', margin: 5 }}>
//           <Text style={styles.brand}>{productData.brand}</Text>

//           {/* Rating */}
//           <View style={styles.ratingContainer}>
//             <Icon name="star" size={16} color="gold" />
//             <Icon name="star" size={16} color="gold" />
//             <Icon name="star" size={16} color="gold" />
//             <Icon name="star" size={16} color="gold" />
//             <Icon name="star" size={16} color="gold" />
//             <Text style={styles.ratingText}>{productData.rating}</Text>
//           </View>
//         </View>

//         {/* Price Section */}
//         <View style={styles.priceContainer}>
//           <Text style={styles.price}>{productData.price}</Text>
//           <Text style={styles.oldPrice}>{productData.oldPrice}</Text>
//         </View>

//         {/* Color Selection */}
//         <Text style={styles.selectColorText}>Select Color</Text>
//         <View style={styles.colorOptions}>
//           {productData.colors.map((color) => (
//             <TouchableOpacity
//               key={color.id}
//               style={[
//                 styles.colorCircle,
//                 { backgroundColor: color.colorCode },
//                 selectedColor === color.id && styles.selectedColor,
//               ]}
//               onPress={() => setSelectedColor(color.id)}
//             />
//           ))}
//         </View>

//         {/* Buttons */}
//         <View style={styles.buttonContainer}>
//           <TouchableOpacity style={styles.cartButton} onPress={() => navigation.navigate("Cart")}>
//             <Text style={styles.cartButtonText}>Add to cart</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.buyNowButton} onPress={() => navigation.navigate('Payment')}>
//             <Text style={styles.buyNowText}>Buy Now</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//       );
// };

//       const styles = StyleSheet.create({
//         container: {
//         flex: 1,
//       backgroundColor: "#0D0D0D",
//       padding: 15,
//   },
//       mainImage: {
//         width: "100%",
//       height: 250,
//       borderRadius: 10,
//       resizeMode: "contain",
//   },
//       thumbnailImage: {
//         width: 60,
//       height: 60,
//       margin: 5,
//       borderRadius: 8,
//       resizeMode: "contain",
//       borderWidth: 1,
//       borderColor: "#ddd",
//   },
//       productName: {
//         fontSize: 15,
//       fontWeight: "bold",
//       marginTop: 10,
//       color:'white'
//   },
//       brand: {
//         fontSize: 14,
//       color: "white",
//       marginVertical: 5,
//   },
//       ratingContainer: {
//         flexDirection: "row",
//       alignItems: "center",
//     // marginVertical: 5,
//   },
//       ratingText: {
//         fontSize: 14,
//       marginLeft: 5,
//       color: "white",
//   },
//       priceContainer: {
//         flexDirection: "row",
//       alignItems: "center",
//       marginVertical: 5,
//   },
//       price: {
//         fontSize: 18,
//       fontWeight: "bold",
//       color: "white",
//   },
//       oldPrice: {
//         fontSize: 14,
//       color: "white",
//       textDecorationLine: "line-through",
//       marginLeft: 5,
//   },
//       selectColorText: {
//         fontSize: 14,
//       fontWeight: "bold",
//       marginTop: 10,
//       color:'white'
//   },
//       colorOptions: {
//         flexDirection: "row",
//       marginVertical: 10,
//   },
//       colorCircle: {
//         width: 30,
//       height: 30,
//       borderRadius: 15,
//       marginRight: 10,
//       borderWidth: 2,
//       borderColor: "transparent",
//   },
//       selectedColor: {
//         borderColor: "black",
//   },
//       buttonContainer: {
//         flexDirection: "row",
//       justifyContent: "space-between",
//       marginTop: 20,
//   },
//       cartButton: {
//         flex: 1,
//       backgroundColor: "#E0E0E0",
//       padding: 15,
//       alignItems: "center",
//       borderRadius: 8,
//       marginRight: 10,
//   },
//       cartButtonText: {
//         fontSize: 16,
//       fontWeight: "bold",
//       color: "#333",
//   },
//       buyNowButton: {
//         flex: 1,
//       backgroundColor: "#2E7D32",
//       padding: 15,
//       alignItems: "center",
//       borderRadius: 8,
//   },
//       buyNowText: {
//         fontSize: 16,
//       fontWeight: "bold",
//       color: "#fff",
//   },
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginTop: 40,
//     bottom: 30,
//     gap: 10
//   },
//   headerTitle: {
//     color: "white",
//     fontSize: 22,
//     fontWeight: "bold",
//   },
// });

//       export default ProductDetails;


import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import Share from "react-native-share"; // Corrected Import
import { useRoute } from "@react-navigation/native";

const productData = {
  name: "Fermin Fabric 3 Seater Sofa In Blue Color",
  brand: "By Royallock",
  rating: "5.0",
  price: "₹46,499",
  oldPrice: "₹47,000",
  images: {
    gray: require("../Images/earbuds.png"),
    Skyblue: require("../Images/earbuds3.png"),
    white: require("../Images/earbuds2.png"),
    navy: require("../Images/earbuds1.png"),
  },
  colors: [
    { id: "gray", colorCode: "gray" },
    { id: "Skyblue", colorCode: "5b89f5" },
    { id: "white", colorCode: "white" },
    { id: "navy", colorCode: "navy" },
  ],
};

const ProductDetails = ({ navigation }) => {
  const [selectedColor, setSelectedColor] = useState("gray");
  const route = useRoute();
  const { id } = route.params || {}; // Get product ID if available

  // Corrected Share function
  const onShare = async () => {
    const shareOptions = {
      title: "Check out this product!",
      message: `Take a look at this product: ${productData.name}\nPrice: ${productData.price}\nBrand: ${productData.brand}`,
      url: `Furniture://product/${id || "1234"}`, // Ensure `id` is handled properly
    };

    try {
      await Share.open(shareOptions);
    } catch (error) {
      console.log("Error sharing:", error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
          <Icon name="arrow-left" size={24} color="white" onPress={() => navigation.goBack()} />
          <Text style={styles.headerTitle}>EarBuds</Text>
        </View>
      </View>

      <Image source={productData.images[selectedColor]} style={styles.mainImage} />

      <FlatList
        data={Object.values(productData.images)}
        horizontal
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity>
            <Image source={item} style={styles.thumbnailImage} />
          </TouchableOpacity>
        )}
      />

      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", bottom: 10 }}>
        <Text style={styles.productName}>{productData.name}</Text>
        <TouchableOpacity onPress={onShare}>
          <Icon name="share-variant-outline" size={30} color="green" />
        </TouchableOpacity>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", margin: 5 }}>
        <Text style={styles.brand}>{productData.brand}</Text>

        <View style={styles.ratingContainer}>
          <Icon name="star" size={16} color="gold" />
          <Icon name="star" size={16} color="gold" />
          <Icon name="star" size={16} color="gold" />
          <Icon name="star" size={16} color="gold" />
          <Icon name="star" size={16} color="gold" />
          <Text style={styles.ratingText}>{productData.rating}</Text>
        </View>
      </View>

      <View style={styles.priceContainer}>
        <Text style={styles.price}>{productData.price}</Text>
        <Text style={styles.oldPrice}>{productData.oldPrice}</Text>
      </View>

      <Text style={styles.selectColorText}>Select Color</Text>
      <View style={styles.colorOptions}>
        {productData.colors.map((color) => (
          <TouchableOpacity
            key={color.id}
            style={[
              styles.colorCircle,
              { backgroundColor: color.colorCode },
              selectedColor === color.id && styles.selectedColor,
            ]}
            onPress={() => setSelectedColor(color.id)}
          />
        ))}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.cartButton} onPress={() => navigation.navigate("Cart")}>
          <Text style={styles.cartButtonText}>Add to cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buyNowButton} onPress={() => navigation.navigate("Payment")}>
          <Text style={styles.buyNowText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0D0D0D", padding: 15 },
  mainImage: { width: "100%", height: 250, borderRadius: 10, resizeMode: "contain" },
  thumbnailImage: { width: 60, height: 60, margin: 5, borderRadius: 8, resizeMode: "contain", borderWidth: 1, borderColor: "#ddd" },
  productName: { fontSize: 15, fontWeight: "bold", marginTop: 10, color: "white" },
  brand: { fontSize: 14, color: "white", marginVertical: 5 },
  ratingContainer: { flexDirection: "row", alignItems: "center" },
  ratingText: { fontSize: 14, marginLeft: 5, color: "white" },
  priceContainer: { flexDirection: "row", alignItems: "center", marginVertical: 5 },
  price: { fontSize: 18, fontWeight: "bold", color: "white" },
  oldPrice: { fontSize: 14, color: "white", textDecorationLine: "line-through", marginLeft: 5 },
  selectColorText: { fontSize: 14, fontWeight: "bold", marginTop: 10, color: "white" },
  colorOptions: { flexDirection: "row", marginVertical: 10 },
  colorCircle: { width: 30, height: 30, borderRadius: 15, marginRight: 10, borderWidth: 2, borderColor: "transparent" },
  selectedColor: { borderColor: "black" },
  buttonContainer: { flexDirection: "row", justifyContent: "space-between", marginTop: 20 },
  cartButton: { flex: 1, backgroundColor: "#E0E0E0", padding: 15, alignItems: "center", borderRadius: 8, marginRight: 10 },
  cartButtonText: { fontSize: 16, fontWeight: "bold", color: "#333" },
  buyNowButton: { flex: 1, backgroundColor: "#2E7D32", padding: 15, alignItems: "center", borderRadius: 8 },
  buyNowText: { fontSize: 16, fontWeight: "bold", color: "#fff" },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 40, bottom: 30, gap: 10 },
  headerTitle: { color: "white", fontSize: 22, fontWeight: "bold" },
});

export default ProductDetails;
