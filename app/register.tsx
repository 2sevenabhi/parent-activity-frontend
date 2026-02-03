import { View, Text, TextInput, Button, Alert } from "react-native";
import { useState } from "react";
import api from "../src/api/api";

export default function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async () => {
        try {
            const res = await api.post("/api/parents", {
                name,
                email,
                password,
            });

            Alert.alert("Success", "Parent registered successfully!");
            console.log(res.data);
        } catch (err) {
            console.error(err);
            Alert.alert("Error", "Registration failed");
        }
    };

    return (
        <View style={{ flex: 1, padding: 20, justifyContent: "center", gap: 15 }}>
            <Text style={{ fontSize: 22, fontWeight: "bold" }}>
                Register Parent
            </Text>

            <TextInput
                placeholder="Name"
                value={name}
                onChangeText={setName}
                style={{ borderWidth: 1, padding: 10, borderRadius: 6 }}
            />

            <TextInput
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                style={{ borderWidth: 1, padding: 10, borderRadius: 6 }}
            />

            <TextInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                style={{ borderWidth: 1, padding: 10, borderRadius: 6 }}
            />

            <Button title="Register" onPress={handleRegister} />
        </View>
    );
}
