import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, User as FirebaseUser } from "firebase/auth";
import { auth } from "../services/firebase";
import { User, UserRole } from "../types";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  setProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setFirebaseUser(currentUser);
      if (currentUser) {
        // For the MVP we hydrate minimal profile from Firebase auth and local defaults
        setUser({
          id: currentUser.uid,
          email: currentUser.email ?? "",
          name: currentUser.displayName ?? "Athlete",
          role: (currentUser.displayName?.includes("Parent") ? "parent" : "athlete") as UserRole,
          createdAt: Date.now()
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  const signIn = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const setProfile = (data: Partial<User>) => {
    setUser((prev) => {
      if (prev) return { ...prev, ...data };
      if (data.email && data.role && data.name) {
        return {
          id: data.id ?? `local-${Date.now()}`,
          email: data.email,
          name: data.name,
          role: data.role,
          createdAt: Date.now(),
          ...data
        } as User;
      }
      return prev;
    });
  };

  return <AuthContext.Provider value={{ user, loading, signIn, setProfile }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
