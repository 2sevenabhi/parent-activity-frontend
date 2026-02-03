import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
    Button,
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
import api from "../api/api";

export default function DashboardScreen() {

    const { parentId } = useLocalSearchParams();

    const [children, setChildren] = useState([]);

    useEffect(() => {
        if (parentId) {
            loadChildren();
        }
    }, [parentId]);

    const loadChildren = async () => {
        try {
            console.log("📦 Dashboard parentId =", parentId);

            const res = await api.get(`/api/children/parent/${parentId}`);
            setChildren(res.data);
        } catch (err) {
            console.log(err);
            alert("Failed to load children");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Parent Dashboard</Text>

            <FlatList
                data={children}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <Pressable
                        style={styles.card}
                        onPress={() =>
                            router.push({
                                pathname: "/child-details",
                                params: {
                                    childId: item.id,
                                    name: item.name,
                                },
                            })
                        }
                    >
                        <Text style={{ fontWeight: "bold" }}>{item.name}</Text>
                        <Text>Age: {item.age}</Text>
                        <Text>Interests: {item.interests}</Text>
                    </Pressable>
                )}
            />

            <Button
                title="➕ Add Child"
                onPress={() =>
                    router.push({
                        pathname: "/add-child",
                        params: { parentId },
                    })
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 15,
    },
    card: {
        padding: 15,
        borderWidth: 1,
        borderRadius: 8,
        marginBottom: 10,
    },
});
