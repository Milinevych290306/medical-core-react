import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC7DCDp_MSJsbRP-_MHLdHvUVTmr8nyPKI",
  authDomain: "medical-todo-420bc.firebaseapp.com",
  projectId: "medical-todo-420bc",
  storageBucket: "medical-todo-420bc.firebasestorage.app",
  messagingSenderId: "639193864932",
  appId: "1:639193864932:web:77f38c1c403c813b4baaf1",
  measurementId: "G-8FMYCD21YS"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();