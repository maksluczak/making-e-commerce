import { apiClient } from "@/services/api/apiClient";
import type { LoginRequest, RegisterRequest, User } from "./types";

export const login = (data: LoginRequest) => apiClient.post<User>("/auth/login", data);

export const register = (data: RegisterRequest) => apiClient.post<User>("/auth/register", data);

export const logout = () => apiClient.post<void>("/auth/logout");

export const getMe = () => apiClient.get<User>("/auth/me");
