import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useSharedValue, withSpring, useAnimatedStyle } from 'react-native-reanimated';
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const LoginScreen = ({ navigation }) => {
    const rotateY = useSharedValue(0);
    const [screen, setScreen] = useState('login');
    const [visible, setVisible] = useState(false);
    const pressVisible = () => {
        setVisible(!visible);
    };
    const frontAnimatedStyle = useAnimatedStyle(() => ({
        transform: [{ rotateY: `${rotateY.value}deg` }]
    }));

    const toggleScreen = (newScreen) => {
        rotateY.value = withSpring(screen === 'login' ? 180 : 0);
        setScreen(newScreen);
    };

    return (
        <View style={styles.container}>
            {/* <Text style={{fontSize:18,alignItems:'center',fontWeight:'bold',color:'white',bottom:25}}>Welcome</Text>
         <Text style={{fontSize:18,alignItems:'center',fontWeight:'bold',color:'white',bottom:20}}>MABERU CREATIONS</Text> */}
            <Image
                source={require('../Images/Logo1.png')}
                style={styles.logo}
            />
            <View style={[styles.card, frontAnimatedStyle]}>
                {screen === 'login' && (
                    <View style={styles.innerCard}>
                        <Text style={styles.title}>Login</Text>
                        <TextInput placeholder="Email" style={styles.input} />
                        <TextInput placeholder="Password" secureTextEntry style={styles.input} />
                        <TouchableOpacity style={styles.button}><Text style={styles.buttonText} onPress={() => navigation.navigate("Main")}>Login</Text></TouchableOpacity>
                        <TouchableOpacity onPress={() => toggleScreen('forgotPassword')}><Text style={styles.link}>Forgot Password?</Text></TouchableOpacity>
                        <TouchableOpacity onPress={() => toggleScreen('register')}><Text style={styles.link}>Go to Register</Text></TouchableOpacity>
                    </View>
                )}
                {screen === 'register' && (
                    <View style={styles.innerCard}>
                        <Text style={styles.title}>Register</Text>
                        <TextInput placeholder="Name" style={styles.input} />
                        <TextInput placeholder="Email" style={styles.input} />
                        <TextInput placeholder="Password" secureTextEntry style={styles.input} />
                        <TouchableOpacity style={styles.button}><Text style={styles.buttonText}>Sign Up</Text></TouchableOpacity>
                        <TouchableOpacity onPress={() => toggleScreen('login')}><Text style={styles.link}>Go to Login</Text></TouchableOpacity>
                    </View>
                )}
                {screen === 'forgotPassword' && (
                    <View style={styles.innerCard}>
                        <Text style={styles.title}>Forgot Password</Text>
                        <TextInput placeholder="Enter your email" style={styles.input} />
                        <TouchableOpacity style={styles.button} onPress={() => toggleScreen('resetPassword')}><Text style={styles.buttonText}>Reset Password</Text></TouchableOpacity>
                        <TouchableOpacity onPress={() => toggleScreen('login')}><Text style={styles.link}>Back to Login</Text></TouchableOpacity>
                    </View>
                )}
                {screen === 'resetPassword' && (
                    <View style={styles.innerCard}>
                        <Text style={styles.title}>Reset Password</Text>
                        <TextInput placeholder="New Password" secureTextEntry style={styles.input} />
                        <TextInput placeholder="Confirm Password" secureTextEntry style={styles.input} />
                        <TouchableOpacity style={styles.button} onPress={() => toggleScreen('login')}><Text style={styles.buttonText}>Update Password</Text></TouchableOpacity>
                        <TouchableOpacity onPress={() => toggleScreen('login')}><Text style={styles.link}>Back to Login</Text></TouchableOpacity>
                    </View>
                )}
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 20 }}>
                <TouchableOpacity style={[styles.socialButton]}>
                    <Icon name="facebook" size={30} color="#fff" />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.socialButton]}>
                    <Icon name="instagram" size={30} color="#fff" />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.socialButton]}>
                    <Icon name="whatsapp" size={30} color="#fff" />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.socialButton]}>
                    <Icon name="twitter" size={30} color="#fff" />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0D0D0D',
    },
    card: {
        width: 300,
        height: 350,
        backgroundColor: '#222',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.5,
        shadowRadius: 10,
        transform: [{ perspective: 1000 }],
    },
    innerCard: {
        width: '100%',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        color: 'white',
        marginBottom: 20,
    },
    input: {
        width: '80%',
        height: 40,
        backgroundColor: 'white',
        borderRadius: 5,
        paddingHorizontal: 10,
        marginVertical: 10,
    },
    button: {
        backgroundColor: '#ff6600',
        padding: 10,
        borderRadius: 5,
        marginTop: 10,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
    },
    link: {
        color: '#ff6600',
        marginTop: 10,
    },
    socialButton: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 10,
        borderRadius: 10,
        justifyContent: "center",
        marginBottom: 10,
        width: "10%",
        marginVertical: 50
    },
    logo: {
        width: 210,
        height: 200,
        borderRadius: 250,
    },
});

export default LoginScreen;
