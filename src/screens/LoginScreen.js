import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");

  const handleLogin = () => {
    if (!email || !email.includes("@")) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }

    // Login success → go to Home screen
    navigation.replace("Home");
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 20 }}>Login</Text>

      <TextInput
        placeholder="Enter Email"
        value={email}
        onChangeText={setEmail}
        style={{
          backgroundColor: "#fff",
          padding: 14,
          borderRadius: 8,
          marginBottom: 20,
        }}
      />

      <TouchableOpacity
        style={{
          backgroundColor: "#2563eb",
          padding: 15,
          borderRadius: 8,
        }}
        onPress={handleLogin}
      >
        <Text style={{ color: "#fff", textAlign: "center", fontSize: 16 }}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}
