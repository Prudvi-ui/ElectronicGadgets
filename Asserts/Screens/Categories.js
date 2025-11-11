import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const categories = [
  { id: '1', title: 'Watches', image: require('../Images/watch.png') },
  { id: '2', title: 'Ear-Buds', image: require('../Images/earbuds3.png') },
  { id: '3', title: 'Ear-Phones', image: require('../Images/earphone1.png') },
  { id: '4', title: 'LapTops', image: require('../Images/Laptop1.png') },
  { id: '5', title: 'PowerBanks', image: require('../Images/Powerbanks.png') },
  { id: '6', title: 'PenDrives', image: require('../Images/pendrives1.png') },
];

const CategoryItem = ({ item, navigation }) => (
  <TouchableOpacity
    style={styles.card}
    onPress={() => navigation.navigate("Products")}
  >
    <Image source={item.image} style={styles.image} />
    <Text style={styles.text}>{item.title}</Text>
  </TouchableOpacity>
);

const Categories = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
          <Icon name="arrow-left" size={24} color="white" onPress={() => navigation.goBack()} />
          <Text style={styles.headerTitle}>Categories</Text>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity onPress={() => navigation.navigate("Search")}>
            <Icon name="magnify" size={24} color="white" style={styles.iconMargin} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Icon name="heart-outline" size={24} color="white" style={styles.iconMargin} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Icon name="bell" size={24} color="white" style={styles.iconMargin} onPress={() => navigation.navigate("Notification")} />
          </TouchableOpacity>
        </View>
      </View>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CategoryItem item={item} navigation={navigation} />}  // Pass navigation here
        numColumns={2}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 10,
  },
  list: {
    alignItems: 'center',
  },
  card: {
    // backgroundColor: '#111',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 10,
    padding: 10,
    width: 150,
    height: 150,
  },
  image: {
    width: 150,
    height: 90,
    resizeMode: 'contain',
  },
  text: {
    color: '#fff',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 40,
    bottom: 30,
    gap: 10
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
});

export default Categories;
