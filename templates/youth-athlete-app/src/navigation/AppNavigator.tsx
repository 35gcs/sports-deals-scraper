import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AuthScreen from "../screens/AuthScreen";
import AthleteHomeScreen from "../screens/AthleteHomeScreen";
import SessionScreen from "../screens/SessionScreen";
import SessionSummaryScreen from "../screens/SessionSummaryScreen";
import AthleteProgressScreen from "../screens/AthleteProgressScreen";
import ParentHomeScreen from "../screens/ParentHomeScreen";
import { useAuth } from "../context/AuthContext";
import { UserRole } from "../types";

export type RootStackParamList = {
  Auth: undefined;
  AthleteHome: undefined;
  Session: undefined;
  SessionSummary: { sessionId: string; drillResults: import("../types").DrillResult[] } | undefined;
  AthleteProgress: undefined;
  ParentHome: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return null;
  }

  const role = user?.role as UserRole | undefined;
  const initialRouteName = !user ? "Auth" : role === "parent" ? "ParentHome" : "AthleteHome";

  return (
    <Stack.Navigator
      initialRouteName={initialRouteName}
      screenOptions={{ headerStyle: { backgroundColor: "#0f172a" }, headerTintColor: "#fff" }}
    >
      <Stack.Screen name="Auth" component={AuthScreen} options={{ headerShown: false }} />
      <Stack.Screen name="AthleteHome" component={AthleteHomeScreen} options={{ title: "Today" }} />
      <Stack.Screen name="Session" component={SessionScreen} options={{ title: "Session" }} />
      <Stack.Screen name="SessionSummary" component={SessionSummaryScreen} options={{ title: "Summary" }} />
      <Stack.Screen name="AthleteProgress" component={AthleteProgressScreen} options={{ title: "Progress" }} />
      <Stack.Screen name="ParentHome" component={ParentHomeScreen} options={{ title: "Parent" }} />
    </Stack.Navigator>
  );
};
