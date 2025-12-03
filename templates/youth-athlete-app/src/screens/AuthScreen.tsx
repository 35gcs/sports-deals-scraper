import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useAuth } from "../context/AuthContext";
import { UserRole } from "../types";

type Props = NativeStackScreenProps<RootStackParamList, "Auth">;

const AuthScreen: React.FC<Props> = ({ navigation }) => {
  const { setProfile } = useAuth();
  const [role, setRole] = useState<UserRole>("athlete");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sport, setSport] = useState("basketball");
  const [level, setLevel] = useState("rec");

  const handleContinue = () => {
    const profile = {
      name: name || (role === "parent" ? "Parent" : "Athlete"),
      email: email || `${role}@example.com`,
      role,
      sport,
      level
    };
    setProfile(profile);
    navigation.replace(role === "parent" ? "ParentHome" : "AthleteHome");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>
      <Text style={styles.subtitle}>Who are you?</Text>
      <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[styles.toggleButton, role === "athlete" && styles.selected]}
          onPress={() => setRole("athlete")}
        >
          <Text style={styles.toggleText}>Athlete</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleButton, role === "parent" && styles.selected]}
          onPress={() => setRole("parent")}
        >
          <Text style={styles.toggleText}>Parent</Text>
        </TouchableOpacity>
      </View>

      <TextInput style={styles.input} placeholder="Name" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />

      {role === "athlete" && (
        <>
          <TextInput style={styles.input} placeholder="Sport" value={sport} onChangeText={setSport} />
          <TextInput style={styles.input} placeholder="Level" value={level} onChangeText={setLevel} />
        </>
      )}

      <TouchableOpacity style={styles.primary} onPress={handleContinue}>
        <Text style={styles.primaryText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: "#0b1224", justifyContent: "center" },
  title: { fontSize: 28, fontWeight: "700", color: "#fff", marginBottom: 8 },
  subtitle: { color: "#cbd5e1", marginBottom: 16 },
  toggleRow: { flexDirection: "row", marginBottom: 16 },
  toggleButton: {
    flex: 1,
    padding: 12,
    backgroundColor: "#1e293b",
    borderRadius: 8,
    marginRight: 8
  },
  selected: { backgroundColor: "#2563eb" },
  toggleText: { color: "#fff", textAlign: "center" },
  input: {
    backgroundColor: "#1e293b",
    padding: 12,
    borderRadius: 8,
    color: "#fff",
    marginBottom: 12
  },
  primary: {
    backgroundColor: "#22c55e",
    padding: 14,
    borderRadius: 8,
    marginTop: 12
  },
  primaryText: { color: "#0b1224", textAlign: "center", fontWeight: "700" }
});

export default AuthScreen;
