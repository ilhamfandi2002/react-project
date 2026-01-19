import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import { loadTasks, saveTasks, Task } from "../../storage/tasksStorage";

function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export default function AddTaskScreen() {
    const router = useRouter();
    const [title, setTitle] = useState("");

    async function onSave() {
        const clean = title.trim();
        if (!clean) {
            Alert.alert("Validation", "Please enter a task title.");
            return;
        }

        const tasks = await loadTasks();
        const newTask: Task = { id: uid(), title: clean, createdAt: Date.now() };
        await saveTasks([newTask, ...tasks]);

        router.back();
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>New Task</Text>

            <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="Task title"
                style={styles.input}
            />

            <Pressable style={styles.button} onPress={onSave}>
                <Text style={styles.buttonText}>Save</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: "white" },
    title: { fontSize: 18, fontWeight: "600", marginBottom: 12 },
    input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 10, padding: 12, marginBottom: 16 },
    button: { backgroundColor: "#1e88e5", paddingVertical: 14, borderRadius: 10 },
    buttonText: { color: "white", textAlign: "center", fontWeight: "600" },
});
