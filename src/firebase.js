// src/firebase.js
import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged 
} from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";

// ✅ ТВОЙ конфиг (проверенный)
const firebaseConfig = {
  apiKey: "AIzaSyBq2pzC-cPoS7CrVEB9DR9HsHSorS8YXNk",
  authDomain: "upsfilms-snezha.firebaseapp.com",
  projectId: "upsfilms-snezha",
  storageBucket: "upsfilms-snezha.appspot.com", // ✅ исправлено!
  messagingSenderId: "246112033387",
  appId: "1:246112033387:web:b4d5a99648ba3ba12c6f2e",
  measurementId: "G-L0PW2M101B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);

async function loginWithGoogle() {
  const result = await signInWithPopup(auth, provider);
  const user = result.user;

  // Сохраняем/обновляем пользователя в Firestore
  await setDoc(doc(db, "users", user.uid), {
    uid: user.uid,
    name: user.displayName || "No name",
    email: user.email,
    avatar: user.photoURL || null,
    lastSeen: new Date().toISOString()
  }, { merge: true });

  return user;
}

function logout() {
  return signOut(auth);
}

// реактивный user
let currentUser = null;
const listeners = new Set();

onAuthStateChanged(auth, (user) => {
  currentUser = user;
  listeners.forEach(fn => fn(user));
});

function onUserChanged(fn) {
  listeners.add(fn);
  // вернуть функцию отписки
  return () => listeners.delete(fn);
}

export { auth, db, loginWithGoogle, logout, onUserChanged, currentUser };
