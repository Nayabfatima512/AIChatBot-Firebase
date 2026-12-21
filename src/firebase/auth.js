import { auth } from "./firebase";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
    onAuthStateChanged
} from "firebase/auth";

export const signupUser = async (email , password)=>{
    try{
        const userCredential = await createUserWithEmailAndPassword(auth,email,password);
        return userCredential.user;
    }
    catch(error){
        throw error;
    }
    
}

export const loginUser  = async(email , password)=>{
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email,password);
        return userCredential.user;

    }catch(error){
        throw error;
    }
}

// logout
export const logoutUser = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    throw error;
  }
};

//sign UP with google
const googleProvider = new GoogleAuthProvider();
export const loginWithGoogle = async ()=>{
    try{
        const result = await signInWithPopup(auth,googleProvider);
        return result.user;
    }catch(error){
        console.log("Firebase Google Auth Error:", error.code);
        throw error;
    }
} 

//chceck athuntication of user
export const checkAuthState = (callback)=>{
    return onAuthStateChanged(auth,(user)=>{
        callback(user);
    })
}