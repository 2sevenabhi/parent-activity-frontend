import { router } from "expo-router";
import { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import api from "../src/api/api";

import * as Device from "expo-device";
import * as Notifications from "expo-notifications";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // 🔔 Ask permission + get push token
    const registerForPushNotifications = async (parentId: number) => {

        if (!Device.isDevice) {
            alert("Must use physical device for push notifications");
            return;
        }

        const { status: existingStatus } =
            await Notifications.getPermissionsAsync();

        let finalStatus = existingStatus;

        if (existingStatus !== "granted") {
            const { status } =
                await Notifications.requestPermissionsAsync();
            finalStatus = status;
        }

        if (finalStatus !== "granted") {
            alert("Notification permission denied");
            return;
        }

        const tokenData = await Notifications.getExpoPushTokenAsync();

        const token = tokenData.data;

        console.log("📲 PUSH TOKEN:", token);

        // 🔥 send to backend
        await api.post(`/api/parents/${parentId}/device-token`, {
            token,
        });
    };

    const handleLogin = async () => {
        try {

            const res = await api.post("/api/parents/login", {
                email,
                password,
            });

            const parentId = res.data.id;

            Alert.alert("Success", "Login successful!");

            // 🔔 collect & save token
            await registerForPushNotifications(parentId);

            // 🔥 PASS parentId to dashboard
            router.push({
                pathname: "/dashboard",
                params: { parentId },
            });

        } catch (err) {
            console.log(err);
            Alert.alert("Error", "Invalid credentials");
        }
    };

    return (
        <View style={{ flex: 1, padding: 20, justifyContent: "center", gap: 15 }}>
            <Text style={{ fontSize: 22, fontWeight: "bold" }}>Login</Text>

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

            <Button title="Login" onPress={handleLogin} />
        </View>
    );
}
