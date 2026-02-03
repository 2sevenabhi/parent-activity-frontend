import { useState } from "react";
import { Button, Text, View } from "react-native";
import api from "../api/api";

export default function TestApiScreen() {
    const [result, setResult] = useState("");

    const callBackend = async () => {
        try {
            const res = await api.get("/parents");
            setResult(JSON.stringify(res.data, null, 2));
        } catch (err) {
            setResult("ERROR: " + err.message);
        }
    };

    return (
        <View style={{ padding: 20 }}>
            <Button title="Call Backend" onPress={callBackend} />
            <Text>{result}</Text>
        </View>
    );
}
