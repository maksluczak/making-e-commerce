import { createContext } from "react";
import type { User } from "./types";

export type AuthStatus = "checking" | "authenticated" | "guest";

export interface AuthContextType {
    status: AuthStatus;
    user: User | null;
    login: (user: User) => void;
    logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);
