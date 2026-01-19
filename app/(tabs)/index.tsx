import React, { useCallback, useState, useEffect } from "react";
import { View, Text, Pressable, FlatList, StyleSheet, Alert } from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { loadTasks, Task, saveTasks } from "../../storage/tasksStorage";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function HomeScreen() {
    const router = useRouter();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // Check if user is logged in
    useEffect(() => {
        const checkLogin = async () => {
            const username = await AsyncStorage.getItem("username");
            if (username) {
                setIsLoggedIn(true); // User is logged in
            } else {
                setIsLoggedIn(false); // User is not logged in
            }
        };
        checkLogin();
    }, []);

    const refresh = useCallback(async () => {
        const data = await loadTasks();
        setTasks(data);
    }, []);

    useFocusEffect(
        useCallback(() => {
            void refresh();
        }, [refresh])
    );

    const logout = async () => {
        await AsyncStorage.removeItem("username");
        await AsyncStorage.removeItem("password");
        setIsLoggedIn(false);
        Alert.alert("Logged Out", "You have been logged out successfully.");
        router.push("/login");
    };

    // ---------- DELETE (tap button) ----------
    async function deleteTask(id: string) {
        const updated = tasks.filter((t) => t.id !== id);
        setTasks(updated);
        await saveTasks(updated);
    }

    function confirmDelete(id: string) {
        Alert.alert("Delete task", "Do you want to delete this task?", [
            { text: "Cancel", style: "cancel" },
            { text: "Delete", style: "destructive", onPress: () => void deleteTask(id) },
        ]);
    }
    // ----------------------------------------

    // Keep the cast to avoid TS issues in your template
    const renderItem = (({ item }: { item: Task }) => {
        return (
            <View style={styles.taskCard}>
                <Text style={styles.taskTitle}>{item.title}</Text>
                <Text style={styles.taskDate}>{new Date(item.createdAt).toLocaleString()}</Text>

                <Pressable style={styles.deleteButton} onPress={() => confirmDelete(item.id)}>
                    <Text style={styles.deleteButtonText}>Delete</Text>
                </Pressable>
            </View>
        );
    }) as unknown as (info: { item: Task }) => React.ReactElement;

    if (!isLoggedIn) {
        return (
            <View style={styles.container}>
                <Text style={styles.title}>TaskMate</Text>

                <Pressable style={styles.addButton} onPress={() => router.push("/(tabs)/login")}>
                    <Text style={styles.addButtonText}>Login</Text>
                </Pressable>
                <Pressable style={styles.addButton} onPress={() => router.push("/(tabs)/signup")}>
                    <Text style={styles.addButtonText}>Sign Up</Text>
                </Pressable>
            </View>
        );
    }

    // If logged in, display tasks
    return (
        <View style={styles.container}>
            <Text style={styles.title}>TaskMate</Text>

            <Pressable style={styles.addButton} onPress={() => router.push("/(tabs)/add-task")}>
                <Text style={styles.addButtonText}>Add Task</Text>
            </Pressable>

            <FlatList
                data={tasks}
                keyExtractor={(t) => t.id}
                ListEmptyComponent={<Text style={styles.emptyText}>No tasks yet.</Text>}
                renderItem={renderItem as any}
            />

            <Pressable style={styles.logoutButton} onPress={logout}>
                <Text style={styles.logoutButtonText}>Logout</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: "white" },
    title: { fontSize: 22, fontWeight: "600", marginBottom: 16, marginTop:50 },


    addButton: {
        backgroundColor: "#1e88e5",
        paddingVertical: 14,
        borderRadius: 10,
        marginBottom: 20,
    },
    addButtonText: {
        color: "white",
        textAlign: "center",
        fontWeight: "600",
        fontSize: 16,
    },

    taskCard: {
        padding: 14,
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 10,
        marginBottom: 12,
    },
    taskTitle: { marginTop:100,  fontSize: 16, fontWeight: "500" },
    taskDate: { marginTop: 4, fontSize: 12, color: "#666" },

    deleteButton: {
        marginTop: 12,
        backgroundColor: "#e53935",
        paddingVertical: 10,
        borderRadius: 8,
    },
    deleteButtonText: {
        color: "white",
        textAlign: "center",
        fontWeight: "600",
    },

    emptyText: { textAlign: "center", marginTop: 40, color: "#777" },

    logoutButton: {
        marginTop: 20,
        backgroundColor: "#e53935",
        paddingVertical: 14,
        borderRadius: 10,
    },
    logoutButtonText: {
        color: "white",
        textAlign: "center",
        fontWeight: "600",
        fontSize: 16,
    },
});
