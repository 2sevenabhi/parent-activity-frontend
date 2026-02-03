import { router } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Home() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
      }}
    >
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>
        Parent Activity App
      </Text>

      <Button
        title="Register Parent"
        onPress={() => router.push("/register")}
      />

      <Button
        title="Login"
        onPress={() => router.push("/login")}
      />
    </View>
  );
}
