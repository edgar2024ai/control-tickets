import { db } from "@/shared/lib/firebase";
import { User } from "@/shared/types/user";
import { doc, getDoc, getDocs, collection, updateDoc, setDoc } from "firebase/firestore";

export const userService = {
  async getUsers(): Promise<User[]> {
    const querySnapshot = await getDocs(collection(db, "users"));
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as User));
  },

  async getUserById(id: string): Promise<User | null> {
    const docRef = doc(db, "users", id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data()
      } as User;
    }
    return null;
  },

  async updatePreferences(userId: string, preferences: User["preferences"]): Promise<User> {
    const docRef = doc(db, "users", userId);
    await updateDoc(docRef, { preferences });
    const docSnap = await getDoc(docRef);
    return {
      id: docSnap.id,
      ...docSnap.data()
    } as User;
  },
};
