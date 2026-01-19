import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export default function SignupScreen() {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    async function handleSignup() {
        if (!username || !password) {
            Alert.alert("Error", "Please fill out both fields.");
            return;
        }

        // Store the user credentials in AsyncStorage
        await AsyncStorage.setItem("username", username);
        await AsyncStorage.setItem("password", password);

        Alert.alert("Success", "Account created successfully!");
        router.push("/login"); // Navigate to login page
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Signup</Text>

            <TextInput
                value={username}
                onChangeText={setUsername}
                placeholder="Username"
                style={styles.input}
            />
            <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Password"
                secureTextEntry
                style={styles.input}
            />

            <Pressable style={styles.button} onPress={handleSignup}>
                <Text style={styles.buttonText}>Create Account</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    title: { fontSize: 22, fontWeight: "600", marginBottom: 20 },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 10,
        padding: 12,
        marginBottom: 16,
    },
    button: {
        backgroundColor: "#1e88e5",
        paddingVertical: 14,
        borderRadius: 10,
    },
    buttonText: {
        color: "white",
        textAlign: "center",
        fontWeight: "600",
        fontSize: 16,
    },
});
