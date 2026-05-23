import { initializeApp } from "firebase/app";

import {
  getAuth,
  GoogleAuthProvider,
  FacebookAuthProvider,
  TwitterAuthProvider,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBsV9_a6caicbg5WfDUS8kj1JiLF5Xq79I",
  authDomain: "modelmarket-c767f.firebaseapp.com",
  projectId: "modelmarket-c767f",
  storageBucket: "modelmarket-c767f.firebasestorage.app",
  messagingSenderId: "851453066420",
  appId: "1:851453066420:web:0cde17c59d0e8f24faabe1",
  measurementId: "G-HPM7JM07B8",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();

export const facebookProvider = new FacebookAuthProvider();

export const twitterProvider = new TwitterAuthProvider();
