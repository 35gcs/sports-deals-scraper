import React, { useMemo, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useAuth } from "../context/AuthContext";
import { drills } from "../data/drills";
import { sessionTemplates } from "../data/sessionTemplates";
import { getTodaySessionTemplateForAthlete } from "../utils/sessionSelection";
import { calculateStreak } from "../utils/streak";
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
      { drillId: "single-leg-balance", reps: 0, qualityScore: 85 }
    ]
  }
];

type Props = NativeStackScreenProps<RootStackParamList, "AthleteHome">;

const AthleteHomeScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useAuth();
  const [sessions] = useState<Session[]>(mockSessions);

  const sessionTemplate = useMemo(() => {
    if (!user) return null;
    return getTodaySessionTemplateForAthlete(user, sessionTemplates);
  }, [user]);

  const streak = calculateStreak(sessions);
  const totalReps = sessions.reduce(
    (sum, session) => sum + session.drillResults.reduce((r, d) => r + d.reps, 0),
    0
  );

  const drillsForTemplate = sessionTemplate?.drillIds.map((id) => drills.find((d) => d.id === id)).filter(Boolean) ?? [];

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Today's Session</Text>
      <Text style={styles.subheading}>{sessionTemplate?.id ?? "No session found"}</Text>

      <FlatList
        data={drillsForTemplate}
        keyExtractor={(item) => item!.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item?.name}</Text>
            <Text style={styles.cardBody}>{item?.description}</Text>
          </View>
        )}
      />

      <TouchableOpacity style={styles.primary} onPress={() => navigation.navigate("Session")}
        disabled={!sessionTemplate}
      >
        <Text style={styles.primaryText}>Start Session</Text>
      </TouchableOpacity>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{streak}</Text>
          <Text style={styles.statLabel}>Day streak</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{totalReps}</Text>
          <Text style={styles.statLabel}>Reps this week</Text>
        </View>
      </View>

      <TouchableOpacity onPress={() => navigation.navigate("AthleteProgress")}
        style={[styles.primary, styles.secondary]}
      >
        <Text style={styles.secondaryText}>View Progress</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#0b1224" },
  heading: { color: "#fff", fontSize: 24, fontWeight: "700" },
  subheading: { color: "#cbd5e1", marginBottom: 12 },
  card: { backgroundColor: "#111827", padding: 12, borderRadius: 8, marginBottom: 8 },
  cardTitle: { color: "#fff", fontWeight: "600" },
  cardBody: { color: "#e2e8f0", marginTop: 4 },
  primary: { backgroundColor: "#22c55e", padding: 14, borderRadius: 8, marginTop: 8 },
  primaryText: { color: "#0b1224", textAlign: "center", fontWeight: "700" },
  statsRow: { flexDirection: "row", marginTop: 16 },
  stat: { flex: 1 },
  statValue: { color: "#fff", fontSize: 20, fontWeight: "700" },
  statLabel: { color: "#94a3b8" },
  secondary: { backgroundColor: "transparent", borderWidth: 1, borderColor: "#22c55e" },
  secondaryText: { color: "#22c55e", textAlign: "center", fontWeight: "700" }
});

export default AthleteHomeScreen;
