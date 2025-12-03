import React, { useMemo, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useAuth } from "../context/AuthContext";
import { drills } from "../data/drills";
import { sessionTemplates } from "../data/sessionTemplates";
import { getTodaySessionTemplateForAthlete } from "../utils/sessionSelection";
import { analyzeDrillVideo } from "../services/mockCv";
import { DrillResult } from "../types";

 type Props = NativeStackScreenProps<RootStackParamList, "Session">;

const SessionScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useAuth();
  const [activeIndex, setActiveIndex] = useState(0);
  const [results, setResults] = useState<DrillResult[]>([]);
  const [inProgress, setInProgress] = useState(false);

  const sessionTemplate = useMemo(() => {
    if (!user) return null;
    return getTodaySessionTemplateForAthlete(user, sessionTemplates);
  }, [user]);

  const drillsForTemplate = sessionTemplate?.drillIds.map((id) => drills.find((d) => d.id === id)).filter(Boolean) ?? [];
  const activeDrill = drillsForTemplate[activeIndex];

  const completeDrill = async () => {
    if (!activeDrill) return;
    setInProgress(true);
    const analysis = await analyzeDrillVideo(activeDrill.videoUrl);
    const nextResults = [...results, { drillId: activeDrill.id, ...analysis }];
    setResults(nextResults);
    setInProgress(false);

    if (activeIndex + 1 < drillsForTemplate.length) {
      setActiveIndex(activeIndex + 1);
    } else {
      const sessionId = `session-${Date.now()}`;
      navigation.replace("SessionSummary", { sessionId, drillResults: nextResults });
    }
  };

  if (!activeDrill) {
    return (
      <View style={styles.container}>
        <Text style={styles.heading}>No drills available for today.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{activeDrill.name}</Text>
      <Text style={styles.description}>{activeDrill.description}</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Target reps: {activeDrill.targetReps}</Text>
        {activeDrill.durationSeconds ? (
          <Text style={styles.label}>Duration: {activeDrill.durationSeconds}s</Text>
        ) : null}
      </View>

      <TouchableOpacity style={[styles.primary, inProgress && styles.disabled]} onPress={completeDrill} disabled={inProgress}>
        <Text style={styles.primaryText}>{inProgress ? "Analyzing..." : "Complete Drill"}</Text>
      </TouchableOpacity>
      <Text style={styles.progress}>
        Drill {activeIndex + 1} of {drillsForTemplate.length}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#0b1224" },
  heading: { color: "#fff", fontSize: 24, fontWeight: "700", marginBottom: 8 },
  description: { color: "#cbd5e1", marginBottom: 16 },
  card: { backgroundColor: "#111827", padding: 12, borderRadius: 8, marginBottom: 16 },
  label: { color: "#e2e8f0" },
  primary: { backgroundColor: "#22c55e", padding: 14, borderRadius: 8, marginTop: 8 },
  disabled: { opacity: 0.6 },
  primaryText: { color: "#0b1224", textAlign: "center", fontWeight: "700" },
  progress: { color: "#94a3b8", marginTop: 12 }
});

export default SessionScreen;
