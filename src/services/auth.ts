import { app } from "./firebase";
import { getAuth, GoogleAuthProvider, signInWithPopup, type Auth, type AuthProvider } from "firebase/auth";


export const auth = getAuth(app);


export const GoogleProvider = new GoogleAuthProvider

export const handlePopUp = async () => {
    
    try {
        
        await signInWithPopup(auth, GoogleProvider);
    } catch(e) {
        console.log(e)
    }
}