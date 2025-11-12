// lib/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBy4J-MUY1AnqrC_NY8AuSo-0A3_iXo-bU",
  authDomain: "chay-landing-page.firebaseapp.com",
  projectId: "chay-landing-page",
  storageBucket: "chay-landing-page.firebasestorage.app",
  messagingSenderId: "525991886897",
  appId: "1:525991886897:web:37f730223a32b5ecbb1510",
  measurementId: "G-5D1LL4G6H9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Sign up function
export const signUp = async (email, password, name) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return { success: true, user: userCredential.user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Sign in function
export const signIn = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, user: userCredential.user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Logout function
export const logOut = async () => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Submit contact form to Firestore
export const submitContactForm = async (formData) => {
  try {
    await addDoc(collection(db, 'contacts'), {
      ...formData,
      timestamp: serverTimestamp(),
      status: 'new'
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export { auth, db };