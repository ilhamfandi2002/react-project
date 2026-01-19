import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { loadTasks, saveTasks, Task } from "../../../storage/tasksStorage";

export default function EditTaskScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();

    const [title, setTitle] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const run = async () => {
            const tasks = await loadTasks();
            const task = tasks.find((t) => t.id === id);

            if (!task) {
                Alert.alert("Not found", "This task does not exist anymore.");
                router.back();
                return;
            }

            setTitle(task.title);
            setLoading(false);
        };

        void run();
    }, [id, router]);

    async function onSave() {
        const clean = title.trim();
        if (!clean) {
            Alert.alert("Validation", "Please enter a task title.");
            return;
        }

        const tasks = await loadTasks();
        const updated = tasks.map((t) => (t.id === id ? { ...t, title: clean } : t));

        await saveTasks(updated);

        // Show the saved message
        Alert.alert("Success", "Task saved successfully! ✅", [
            { text: "OK", onPress: () => router.back() },
        ]);
    }


    if (loading) {
        return (
            <View style={styles.container}>
                <Text>Loading...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Edit Task</Text>

            <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="Task title"
                style={styles.input}
            />

            <Pressable style={styles.saveButton} onPress={() => void onSave()}>
                <Text style={styles.saveButtonText}>Save</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    title: { fontSize: 20, fontWeight: "600", marginBottom: 14 },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 10,
        padding: 12,
        marginBottom: 16,
    },
    saveButton: {
        backgroundColor: "#1e88e5",
        paddingVertical: 14,
        borderRadius: 10,
    },
    saveButtonText: {
        color: "white",
        textAlign: "center",
        fontWeight: "600",
        fontSize: 16,
    },
});
