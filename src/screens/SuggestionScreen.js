import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Button,
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";
import api from "../api/api";

export default function SuggestionScreen({ route }) {

    const { childId, childName } = route.params;

    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadSuggestion();
    }, []);

    const loadSuggestion = async () => {
        try {
            setLoading(true);
            const res = await api.get(
                `/api/activities/suggest/${childId}`
            );
            setActivities(res.data);
        } catch (err) {
            console.log(err);
            alert("Failed to load suggestions");
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.category}>{item.category}</Text>
            <Text>{item.description}</Text>
            <Text style={styles.age}>
                Age {item.minAge} – {item.maxAge}
            </Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>
                🎯 Activities for {childName}
            </Text>

            {loading ? (
                <ActivityIndicator size="large" />
            ) : (
                <FlatList
                    data={activities}
                    keyExtractor={(item) =>
                        item.id.toString()
                    }
                    renderItem={renderItem}
                />
            )}

            <Button
                title="🔄 Generate New Plan"
                onPress={loadSuggestion}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    header: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 10,
    },
    card: {
        backgroundColor: "#eef6ff",
        padding: 15,
        borderRadius: 10,
        marginBottom: 12,
    },
    title: {
        fontSize: 17,
        fontWeight: "bold",
    },
    category: {
        fontStyle: "italic",
        marginBottom: 4,
    },
    age: {
        marginTop: 6,
        fontSize: 12,
        color: "#555",
    },
});
