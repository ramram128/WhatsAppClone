// src/firebase/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
    apiKey: "AIzaSyDXAf4tiyVUXakv7AGvs4ngkIC2tA_dLNo",
    authDomain: "whatsappclone-b8bdb.firebaseapp.com",
    projectId: "whatsappclone-b8bdb",
    storageBucket: "whatsappclone-b8bdb.firebasestorage.app",
    messagingSenderId: "888259495030",
    appId: "1:888259495030:web:fde584da17bb511a478b57",
    measurementId: "G-X18K1G3ZD6"
};

// Initialize Core Firebase Application Instance
const app = initializeApp(firebaseConfig);

// Initialize Authentication with AsyncStorage for persistent sessions
const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
});

// Initialize Cloud Firestore Database instance
const db = getFirestore(app);

export { app, auth, db };