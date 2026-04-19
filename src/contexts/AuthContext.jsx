import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { auth } from "../lib/firebase";
import { createUserProfile, getUserProfile } from "../lib/firestore";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        const userProfile = await getUserProfile(user.uid);
        setProfile(userProfile);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  async function register({ name, email, password, role, ...profileData }) {
    const credentials = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(credentials.user, { displayName: name });
    await createUserProfile(credentials.user, { name, role, ...profileData });
    const userProfile = await getUserProfile(credentials.user.uid);
    setProfile(userProfile);
    return { user: credentials.user, profile: userProfile };
  }

  async function login(email, password) {
    const credentials = await signInWithEmailAndPassword(auth, email, password);
    const userProfile = await getUserProfile(credentials.user.uid);
    setProfile(userProfile);
    return { user: credentials.user, profile: userProfile };
  }

  async function logout() {
    await signOut(auth);
  }

  const value = useMemo(
    () => ({
      currentUser,
      profile,
      loading,
      register,
      login,
      logout,
    }),
    [currentUser, profile, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
