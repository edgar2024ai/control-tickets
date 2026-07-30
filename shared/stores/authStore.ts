import { create } from "zustand";
import { AuthSession } from "@/shared/types/auth";
import { authService } from "@/shared/services/authService";
import { auth } from "@/shared/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { userService } from "@/shared/services/userService";

interface AuthState extends AuthSession {
  setSession: (session: AuthSession) => void;
  logout: () => Promise<void>;
  initAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  initAuth: async () => {
    onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Fetch user data from Firestore
          const user = await userService.getUserById(firebaseUser.uid);
          set({ 
            user, 
            isAuthenticated: !!user, 
            isLoading: false, 
            error: null 
          });
        } catch (err) {
          set({ 
            user: null, 
            isAuthenticated: false, 
            isLoading: false, 
            error: "Failed to fetch user data" 
          });
        }
      } else {
        set({ 
          user: null, 
          isAuthenticated: false, 
          isLoading: false, 
          error: null 
        });
      }
    });

    // Initial check
    const session = await authService.getCurrentSession();
    set({ ...session, isLoading: false });
  },

  setSession: (session) => {
    set({ ...session, isLoading: false });
  },

  logout: async () => {
    await authService.logout();
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
    });
  },
}));
