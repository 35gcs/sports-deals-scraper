import React, { useMemo } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";

 type Props = NativeStackScreenProps<RootStackParamList, "SessionSummary">;

const SessionSummaryScreen: React.FC<Props> = ({ route, navigation }) => {
  const results = route.params?.drillResults ?? [];
  const totals = useMemo(() => {
    const totalReps = results.reduce((sum, result) => sum + result.reps, 0);
    const averageQuality = results.length
      ? results.reduce((sum, result) => sum + result.qualityScore, 0) / results.length
      : 0;
    return { totalReps, averageQuality: Number(averageQuality.toFixed(1)) };
  }, [results]);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Nice work!</Text>
      <Text style={styles.subtitle}>Session ID: {route.params?.sessionId}</Text>

      <View style={styles.card}>
        <Text style={styles.statValue}>{totals.totalReps}</Text>
        <Text style={styles.statLabel}>Total reps</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.statValue}>{totals.averageQuality}</Text>
        <Text style={styles.statLabel}>Avg quality</Text>
      </View>

      <TouchableOpacity style={styles.primary} onPress={() => navigation.replace("AthleteHome") }>
        <Text style={styles.primaryText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#0b1224", justifyContent: "center" },
  heading: { color: "#fff", fontSize: 24, fontWeight: "700", marginBottom: 8, textAlign: "center" },
  subtitle: { color: "#cbd5e1", textAlign: "center", marginBottom: 12 },
  card: { backgroundColor: "#111827", padding: 12, borderRadius: 8, marginBottom: 12, alignItems: "center" },
  statValue: { color: "#fff", fontSize: 22, fontWeight: "700" },
  statLabel: { color: "#94a3b8" },
  primary: { backgroundColor: "#22c55e", padding: 14, borderRadius: 8, marginTop: 8 },
  primaryText: { color: "#0b1224", textAlign: "center", fontWeight: "700" }
});

export default SessionSummaryScreen;
