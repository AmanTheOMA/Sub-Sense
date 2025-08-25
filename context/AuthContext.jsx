"use client";

import { auth, db } from "@/firebase";
import { subscriptions } from "@/utils";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export default function AuthProvider(props) {
  const { children } = props;
  const [currentUser, setCurrentUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);

  function signup(email, password) {
    return createUserWithEmailAndPassword(auth, email, password);
  }

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    setCurrentUser(null);
    setUserData(null);
    return signOut(auth);
  }

  async function saveToFirebase(data) {
    try {
      const userRef = doc(db, "users", currentUser.uid);
      const res = setDoc(userRef, { subscriptions: data }, { merge: true });
    } catch (e) {
      console.log(e.message);
    }
  }

  async function handleAddSubscription(newSubscription) {
    if (userData.subscriptions.length > 30) {
      return;
    }
    const newSubscriptions = [...userData.subscriptions, newSubscription];

    setUserData({ subscriptions: newSubscriptions });
    await saveToFirebase(newSubscriptions);
  }

  async function handleDeleteSubscription(index) {
    const newSubscription = userData.subscriptions.filter((val, valIndex) => {
      return valIndex !== index;
    });
    setUserData({ subscriptions: newSubscription });
    await saveToFirebase(newSubscription);
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      try {
        setCurrentUser(user);
        if (!user) {
          return;
        }
        setLoading(true);
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        let firebaseData = { subscriptions: [] };

        //   let firebaseData = { subscriptions };

        if (docSnap.exists()) {
          firebaseData = docSnap.data();
        }

        setUserData(firebaseData);
        setLoading(false);
      } catch (error) {
        console.log(error.message);
      }
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userData,
    loading,
    signup,
    login,
    logout,
    handleAddSubscription,
    handleDeleteSubscription,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
