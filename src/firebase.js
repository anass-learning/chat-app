import { initializeApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence
} from "firebase/auth";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBISF7Hlx0kn1PGE3fL-Q51S7iUpY2OFng",
  authDomain: "minichat-8c4f6.firebaseapp.com",
  projectId: "minichat-8c4f6",
  storageBucket: "minichat-8c4f6.firebasestorage.app",
  messagingSenderId: "235969819188",
  appId: "1:235969819188:web:55a300a7365e6dee4d1061"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);
