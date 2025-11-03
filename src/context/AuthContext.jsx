
import React, { createContext, useState, useEffect } from "react";
import { 
  getAuth, 
  onAuthStateChanged, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut 
} from "firebase/auth";
import { getFirestore, doc, getDoc, setDoc } from "firebase/firestore";
import "../firebase/firebaseConfig";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const auth = getAuth();
  const db = getFirestore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        const cacheKey = `user_${currentUser.uid}`;
        const cached = localStorage.getItem(cacheKey);

        if (cached) {
          setUser(JSON.parse(cached));
          setLoading(false);
          return;
        }

        try {
          const userRef = doc(db, "users", currentUser.uid);
          const userSnap = await getDoc(userRef);

          const userData = {
            uid: currentUser.uid,
            email: currentUser.email,
            role: userSnap.exists() ? userSnap.data().role : "user"
          };

          if (!userSnap.exists()) {
            await setDoc(userRef, { role: "user" });
          }

          localStorage.setItem(cacheKey, JSON.stringify(userData));
          setUser(userData);
        } catch (err) {
          console.error("Auth error:", err);
          setUser({ uid: currentUser.uid, email: currentUser.email, role: "user" });
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const register = async (email, password, role = "user") => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const userData = { uid: userCredential.user.uid, email, role };
    
    await setDoc(doc(db, "users", userCredential.user.uid), { role });
    localStorage.setItem(`user_${userCredential.user.uid}`, JSON.stringify(userData));
    
    setUser(userData);
    return userCredential.user;
  };

  const login = (email, password) => signInWithEmailAndPassword(auth, email, password);
  const logout = () => {
    localStorage.clear();
    return signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};