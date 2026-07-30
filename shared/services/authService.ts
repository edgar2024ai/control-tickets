import { auth, db } from "@/shared/lib/firebase";
import { 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged, 
  User as FirebaseUser 
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { User } from "@/shared/types/user";
import { AuthSession } from "@/shared/types/auth";

export const authService = {
  async login(email: string, password: string): Promise<AuthSession> {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;
      
      // Fetch additional user data from Firestore
      const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
      if (userDoc.exists()) {
        const userData = userDoc.data();
        const user: User = {
          id: firebaseUser.uid,
          name: userData.name,
          email: userData.email,
          role: userData.role,
          createdAt: userData.createdAt,
          preferences: userData.preferences,
          avatarUrl: userData.avatarUrl,
        };
        
        return {
          user,
          token: firebaseUser.accessToken,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        };
      }
      
      throw new Error("User data not found");
    } catch (error: any) {
      console.error("Login error:", error);
      return {
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: error.message,
      };
    }
  },

  async logout(): Promise<void> {
    await signOut(auth);
    // Session is handled by onAuthStateChanged in the store
  },

  async getCurrentSession(): Promise<AuthSession> {
    // This will be handled by the onAuthStateChanged listener in the store
    return {
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: true,
      error: null,
    };
  },

  persistSession(session: AuthSession): void {
    // Firebase Auth handles persistence automatically via onAuthStateChanged
  },
};
