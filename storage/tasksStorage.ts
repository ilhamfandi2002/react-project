import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "TASKMATE_TASKS_V1";

export type Task = {
    id: string;
    title: string;
    createdAt: number;
};

export async function loadTasks(): Promise<Task[]> {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Task[];
}

export async function saveTasks(tasks: Task[]): Promise<void> {
    await AsyncStorage.setItem(KEY, JSON.stringify(tasks));
}
