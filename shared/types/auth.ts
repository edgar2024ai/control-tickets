export type UserRole = "admin" | "organizer" | "attendee";

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  role: UserRole;
  createdAt: string;
  preferences: {
    notifications: boolean;
    theme: "dark" | "light" | "system";
    language: string;
  };
}

export interface AuthSession {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
