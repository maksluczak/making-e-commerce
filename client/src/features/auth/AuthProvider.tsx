"use client";

import { useEffect, useState, type ReactNode } from "react";
import { apiClient } from "@/services/api/apiClient";
import { getMe, logout as logoutRequest } from "./authApi";
import { AuthContext, type AuthStatus } from "./AuthContext";
import type { User } from "./types";

export default function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null | undefined>(undefined);

    useEffect(() => {
        apiClient.onSessionExpired(() => setUser(null));
        getMe()
            .then(setUser)
            .catch(() => setUser(null));
    }, []);

    const logout = async () => {
        await logoutRequest();
        setUser(null);
    };

    const status: AuthStatus = user === undefined ? "checking" : user ? "authenticated" : "guest";

    return (
        <AuthContext.Provider value={{ status, user: user ?? null, login: setUser, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
