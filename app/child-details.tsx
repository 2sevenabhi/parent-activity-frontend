import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Button,
    FlatList,
    Pressable,
    Text,
    View,
} from "react-native";
import api from "../src/api/api";

type Activity = {
    id: number;
    title: string;
    description: string;
};

export default function ChildDetailsPage() {
    const { childId, name } = useLocalSearchParams<{
        childId: string;
        name: string;
    }>();

    const [activities, setActivities] = useState<Activity[]>([]);
    const [completed, setCompleted] = useState<number[]>([]);

    const loadSuggestions = async () => {
        try {
            const res = await api.get(
                `/api/activities/suggest/${childId}`
            );
            setActivities(res.data);
        } catch (err) {
            console.log(err);
            Alert.alert("Error", "Failed to load activities");
        }
    };

    const markDone = async (activityId: number) => {
        try {
            await api.post(
                `/api/daily-log?childId=${childId}&activityId=${activityId}`

            );

            setCompleted((prev) => [...prev, activityId]);
            Alert.alert("Saved", "Activity marked as done");
        } catch (err) {
            console.log(err);
            Alert.alert("Error", "Failed to save activity");
        }
    };


    return (
        <View style={{ flex: 1, padding: 20 }}>
            <Text style={{ fontSize: 22, fontWeight: "bold" }}>
                {name}'s Activities
            </Text>

            <FlatList
                data={activities}
                keyExtractor={(item) =>
                    item.id.toString()
                }
                renderItem={({ item }) => {
                    const done = completed.includes(item.id);

                    return (
                        <View
                            style={{
                                padding: 15,
                                borderWidth: 1,
                                borderRadius: 8,
                                marginBottom: 10,
                                backgroundColor: done
                                    ? "#d4edda"
                                    : "white",
                            }}
                        >
                            <Text
                                style={{
                                    fontWeight: "bold",
                                    fontSize: 16,
                                }}
                            >
                                {item.title}
                            </Text>

                            <Text>{item.description}</Text>

                            <Pressable
                                style={{
                                    marginTop: 10,
                                    backgroundColor: done
                                        ? "green"
                                        : "#007bff",
                                    padding: 8,
                                    borderRadius: 6,
                                    alignSelf: "flex-start",
                                }}
                                disabled={done}
                                onPress={() =>
                                    markDone(item.id)
                                }
                            >
                                <Text style={{ color: "white" }}>
                                    {done
                                        ? "Completed ✔"
                                        : "Mark Done"}
                                </Text>
                            </Pressable>
                        </View>
                    );
                }}
            />

            <Button
                title="🔄 Generate New Plan"
                onPress={loadSuggestions}
            />
        </View>
    );
}
