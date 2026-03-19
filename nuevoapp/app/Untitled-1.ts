import { View, Text, Button } from "react-native";
import { router } from "expo-router";

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Bienvenido a la App
      </Text>

      <Button
        title="Ir al Login"
        onPress={() => router.push("/login")}
      />
    </View>
  );
}
