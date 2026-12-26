import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  getRedirectResult,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { isAdminEmail } from '../data/portalDefaults';
import { auth, db, googleProvider, testConnection } from '../firebase';

interface AuthContextValue {
  user: User | null;
  authLoading: boolean;
  isAdmin: boolean;
  emailVerified: boolean;
  authRedirectError: unknown | null;
  clearAuthRedirectError: () => void;
  loginWithGoogle: () => Promise<void>;
  loginWithGoogleRedirect: () => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (name: string, email: string, password: string) => Promise<void>;
  sendResetPassword: (email: string) => Promise<void>;
  resendVerificationEmail: () => Promise<void>;
  refreshVerificationStatus: () => Promise<boolean>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authRedirectError, setAuthRedirectError] = useState<unknown | null>(null);

  useEffect(() => {
    testConnection();
    getRedirectResult(auth).catch((err) => {
      console.error('Google redirect sign-in error:', err);
      setAuthRedirectError(err);
    });
  }, []);

  const resolveAdminStatus = useCallback(async (firebaseUser: User | null) => {
    if (!firebaseUser || !firebaseUser.emailVerified) {
      setIsAdmin(false);
      return;
    }

    if (isAdminEmail(firebaseUser.email, firebaseUser.emailVerified)) {
      setIsAdmin(true);
      return;
    }

    try {
      const adminSnap = await getDoc(doc(db, 'admins', firebaseUser.uid));
      setIsAdmin(adminSnap.exists());
    } catch {
      setIsAdmin(false);
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      await resolveAdminStatus(firebaseUser);
      setAuthLoading(false);
    });
    return () => unsub();
  }, [resolveAdminStatus]);

  const loginWithGoogle = useCallback(async () => {
    setAuthRedirectError(null);
    await signInWithPopup(auth, googleProvider);
  }, []);

  const loginWithGoogleRedirect = useCallback(async () => {
    setAuthRedirectError(null);
    await signInWithRedirect(auth, googleProvider);
  }, []);

  const loginWithEmail = useCallback(async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email.trim(), password);
  }, []);

  const registerWithEmail = useCallback(async (name: string, email: string, password: string) => {
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    const trimmed = name.trim().slice(0, 80) || 'Admin';
    await updateProfile(cred.user, { displayName: trimmed });
    try {
      await sendEmailVerification(cred.user);
    } catch {
      // non-fatal if throttled
    }
  }, []);

  const sendResetPassword = useCallback(async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim());
  }, []);

  const resendVerificationEmail = useCallback(async () => {
    if (auth.currentUser) {
      await sendEmailVerification(auth.currentUser);
    }
  }, []);

  const refreshVerificationStatus = useCallback(async () => {
    if (!auth.currentUser) return false;
    await auth.currentUser.reload();
    const refreshed = auth.currentUser;
    if (refreshed.emailVerified) {
      await refreshed.getIdToken(true);
      setUser(refreshed);
      await resolveAdminStatus(refreshed);
      return true;
    }
    return false;
  }, [resolveAdminStatus]);

  const logout = useCallback(async () => {
    await signOut(auth);
    setIsAdmin(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        authLoading,
        isAdmin,
        emailVerified: Boolean(user?.emailVerified),
        authRedirectError,
        clearAuthRedirectError: () => setAuthRedirectError(null),
        loginWithGoogle,
        loginWithGoogleRedirect,
        loginWithEmail,
        registerWithEmail,
        sendResetPassword,
        resendVerificationEmail,
        refreshVerificationStatus,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
