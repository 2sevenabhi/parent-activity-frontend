import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import api from "../src/api/api";

export default function AddChildPage() {

    const { parentId } = useLocalSearchParams();

    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [interests, setInterests] = useState("");

    const handleSubmit = async () => {

        if (!name || !age) {
            Alert.alert("Error", "Name and age required");
            return;
        }

        try {

            await api.post(`/api/children/parent/${parentId}`, {
                name,
                age: Number(age),
                interests,
            });

            Alert.alert("Success", "Child added!");

            router.replace({
                pathname: "/dashboard",
                params: { parentId },
            });

        } catch (err) {
            console.log(err);
            Alert.alert("Error", "Failed to add child");
        }
    };

    return (
        <View style={{ flex: 1, padding: 20, justifyContent: "center", gap: 12 }}>

            <Text style={{ fontSize: 22, fontWeight: "bold" }}>
                Add Child
            </Text>

            <TextInput
                placeholder="Child Name"
                value={name}
                onChangeText={setName}
                style={{ borderWidth: 1, padding: 10, borderRadius: 6 }}
            />

            <TextInput
                placeholder="Age"
                keyboardType="numeric"
                value={age}
                onChangeText={setAge}
                style={{ borderWidth: 1, padding: 10, borderRadius: 6 }}
            />

            <TextInput
                placeholder="Interests (comma separated)"
                value={interests}
                onChangeText={setInterests}
                style={{ borderWidth: 1, padding: 10, borderRadius: 6 }}
            />

            <Button title="Save Child" onPress={handleSubmit} />

        </View>
    );
}
