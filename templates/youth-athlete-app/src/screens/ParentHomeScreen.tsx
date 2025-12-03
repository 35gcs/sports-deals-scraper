import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { summarizeWeek } from "../utils/summary";
import { Session } from "../types";

const mockSessions: Session[] = [
  {
    id: "session-1",
    athleteId: "athlete",
    sessionTemplateId: "basketball-balance",
    date: new Date().toISOString().split("T")[0],
    completedAt: Date.now(),
    drillResults: [
      { drillId: "jump-squats", reps: 12, qualityScore: 82 },
      { drillId: "single-leg-balance", reps: 0, qualityScore: 86 }
    ]
  }
];

const ParentHomeScreen: React.FC = () => {
  const summary = summarizeWeek(mockSessions);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Athlete Overview</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Sessions this week</Text>
        <Text style={styles.value}>{summary.sessions}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Total reps</Text>
        <Text style={styles.value}>{summary.totalReps}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Average score</Text>
        <Text style={styles.value}>{summary.averageQuality}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Trend vs last week</Text>
        <Text style={styles.value}>Stable</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#0b1224" },
  heading: { color: "#fff", fontSize: 24, fontWeight: "700", marginBottom: 12 },
  card: { backgroundColor: "#111827", padding: 12, borderRadius: 8, marginBottom: 10 },
  label: { color: "#94a3b8", marginBottom: 4 },
  value: { color: "#fff", fontSize: 20, fontWeight: "700" }
});

export default ParentHomeScreen;
