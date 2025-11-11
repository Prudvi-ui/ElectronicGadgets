import React from 'react';
import { View, Text, Image, FlatList, StyleSheet, ScrollView } from 'react-native';
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const orderDetails = {
    orderId: '0000022222',
    products: [
        {
            id: '1',
            name: 'Fermin Fabric 3 Seater Sofa',
            color: 'Blue',
            price: '₹46,499',
            image: require("../Images/sofa1.png"),
        },
        {
            id: '2',
            name: 'Tier Silver Aluminum Appetizer Platter',
            color: 'Silver',
            price: '₹11,263',
            image: require('../Images/HomeDecor.png')
        },
    ],
    deliveryTime: 'Delivery within 5-6 days',
    orderStatus: [
        { status: 'Placed', date: '20 Mar 2024, wed - 12:23 PM', completed: true },
        { status: 'Packed', date: '', completed: false },
        { status: 'Shipped', date: '', completed: false },
        { status: 'Out of Delivery', date: '', completed: false },
        { status: 'Delivered', date: '', completed: false },
    ],
};

const OrderDetailsScreen = ({navigation}) => {
    return (
        <ScrollView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Icon name="arrow-left" size={24} color={"white"} onPress={() => navigation.goBack()} />
                <Text style={styles.headerText}>Your Orders</Text>
                <Icon name="magnify" size={30} color={"white"} />
            </View>

            {/* Order ID */}
            <Text style={styles.orderId}>Order ID : {orderDetails.orderId}</Text>

            {/* Product List */}
            <FlatList
                data={orderDetails.products}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.productCard}>
                        <Image source={item.image} style={styles.productImage} />
                        <View>
                            <Text style={styles.productName}>{item.name}</Text>
                            <Text style={styles.productColor}>Color: {item.color}</Text>
                            <Text style={styles.productPrice}>{item.price}</Text>
                        </View>
                    </View>
                )}
            />

            <Text style={styles.deliveryTime}>{orderDetails.deliveryTime}</Text>

            {/* Order Status */}
            <Text style={styles.sectionTitle}>Order Status</Text>
            <View style={styles.statusContainer}>
                {orderDetails.orderStatus.map((step, index) => (
                    <View key={index} style={styles.statusRow}>
                        <View style={styles.statusIndicatorContainer}>
                            <View
                                style={[
                                    styles.statusIndicator,
                                    step.completed && styles.statusCompleted
                                ]}
                            />
                            {index !== orderDetails.orderStatus.length - 1 && (
                                <View style={styles.statusLine} />
                            )}
                        </View>
                        <View style={styles.statusTextContainer}>
                            <Text
                                style={[
                                    styles.statusText,
                                    step.completed && styles.statusCompletedText
                                ]}
                            >
                                {step.status}
                            </Text>
                            {step.date ? <Text style={styles.statusDate}>{step.date}</Text> : null}
                        </View>
                    </View>
                ))}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0D0D0D', padding: 15 },
    header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 50 },
    headerText: { fontSize: 18, fontWeight: "bold", color: "white" },
    headerIcons: { flexDirection: 'row' },
    orderId: { color: '#bbb', marginBottom: 15 },
    productCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1e1e1e', padding: 10, borderRadius: 10, marginBottom: 10 },
    productImage: { width: 50, height: 50, borderRadius: 5, marginRight: 10 },
    productName: { color: 'white', fontWeight: 'bold', fontSize: 14 },
    productColor: { color: '#bbb', fontSize: 12 },
    productPrice: { color: '#4CAF50', fontWeight: 'bold', fontSize: 14 },
    deliveryTime: { color: '#4CAF50', marginBottom: 20 },
    sectionTitle: { color: 'white', fontSize: 18, fontWeight: 'bold', marginBottom: 10 },

    // Order Status Styles
    statusContainer: { marginLeft: 10 },
    statusRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
    statusIndicatorContainer: { alignItems: 'center', marginRight: 10 },
    statusIndicator: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#555',
    },
    statusCompleted: { backgroundColor: '#4CAF50' },
    statusLine: {
        width: 2,
        height: 20,
        backgroundColor: '#555',
        position: 'absolute',
        top: 12,
        left: 5,
    },
    statusTextContainer: { flexDirection: 'column' },
    statusText: { color: '#bbb', fontSize: 14 },
    statusCompletedText: { color: '#4CAF50', fontWeight: 'bold' },
    statusDate: { color: '#777', fontSize: 12 },
});

export default OrderDetailsScreen;
