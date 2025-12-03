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
      { drillId: "jump-squats", reps: 12, qualityScore: 80 },
      { drillId: "lateral-shuffles", reps: 20, qualityScore: 78 }
    ]
  }
];

const AthleteProgressScreen: React.FC = () => {
  const summary = summarizeWeek(mockSessions);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Weekly Progress</Text>
      <View style={styles.card}>
        <Text style={styles.statValue}>{summary.sessions}</Text>
        <Text style={styles.statLabel}>Sessions completed</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.statValue}>{summary.totalReps}</Text>
        <Text style={styles.statLabel}>Total reps</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.statValue}>{summary.averageQuality}</Text>
        <Text style={styles.statLabel}>Avg quality score</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#0b1224" },
  heading: { color: "#fff", fontSize: 24, fontWeight: "700", marginBottom: 8 },
  card: {
    backgroundColor: "#111827",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12
  },
  statValue: { color: "#fff", fontSize: 22, fontWeight: "700" },
  statLabel: { color: "#94a3b8" }
});

export default AthleteProgressScreen;
