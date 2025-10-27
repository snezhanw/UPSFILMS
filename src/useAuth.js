import { ref, onMounted } from 'vue';
import { initializeApp } from 'firebase/app';
import { 
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from 'firebase/auth';

// ⚠️ Замени на свой конфиг Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBq2pzC-cPoS7CrVEB9DR9HsHSorS8YXNk",
  authDomain: "upsfilms-snezha.firebaseapp.com",
  projectId: "upsfilms-snezha",
  storageBucket: "upsfilms-snezha.firebasestorage.app",
  messagingSenderId: "246112033387",
  appId: "1:246112033387:web:b4d5a99648ba3ba12c6f2e",
  measurementId: "G-L0PW2M101B"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const user = ref(null);

onAuthStateChanged(auth, (u) => {
  user.value = u;
});

export function useAuth() {
  const login = async (email, password) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const register = async (email, password) => {
    await createUserWithEmailAndPassword(auth, email, password);
  };

  const logout = async () => {
    await signOut(auth);
  };

  return { user, login, register, logout };
}
