import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";

export default function SignupScreen({ navigation, onSignup }) {
  const [email, setEmail] = useState("");

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 20 }}>Signup</Text>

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
          backgroundColor: "green",
          padding: 15,
          borderRadius: 8,
        }}
        onPress={() => onSignup(email)}
      >
        <Text style={{ color: "#fff", textAlign: "center", fontSize: 16 }}>Create Account</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={{ marginTop: 20, textAlign: "center" }}>Already have an account? Login</Text>
      </TouchableOpacity>
    </View>
  );
}
