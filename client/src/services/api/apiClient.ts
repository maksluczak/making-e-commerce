import { ApiError } from "./ApiError";

const BASE_URL = "/api/v1";
const REFRESH_ENDPOINT = "/auth/refresh";

const NO_REFRESH_ENDPOINTS = ["/auth/login", "/auth/register", "/auth/refresh", "/auth/logout"];

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

class ApiClient {
    private refreshRequest: Promise<boolean> | null = null;
    private sessionExpiredHandler: () => void = () => {};

    onSessionExpired(handler: () => void) {
        this.sessionExpiredHandler = handler;
    }

    get<T>(endpoint: string) {
        return this.request<T>("GET", endpoint);
    }

    post<T>(endpoint: string, body?: unknown) {
        return this.request<T>("POST", endpoint, body);
    }

    put<T>(endpoint: string, body?: unknown) {
        return this.request<T>("PUT", endpoint, body);
    }

    patch<T>(endpoint: string, body?: unknown) {
        return this.request<T>("PATCH", endpoint, body);
    }

    delete<T>(endpoint: string) {
        return this.request<T>("DELETE", endpoint);
    }

    private async request<T>(method: Method, endpoint: string, body?: unknown): Promise<T> {
        let response = await this.send(method, endpoint, body);

        if (response.status === 401 && !NO_REFRESH_ENDPOINTS.includes(endpoint)) {
            if (await this.refreshSession()) {
                response = await this.send(method, endpoint, body);
            } else {
                this.sessionExpiredHandler();
            }
        }

        if (!response.ok) {
            throw await ApiError.fromResponse(response);
        }

        if (response.status === 204) {
            return undefined as T;
        }

        const contentType = response.headers.get("Content-Type") ?? "";
        return (contentType.includes("json") ? await response.json() : await response.text()) as Promise<T>;
    }

    private refreshSession(): Promise<boolean> {
        this.refreshRequest ??= this.send("POST", REFRESH_ENDPOINT)
            .then((response) => response.ok)
            .catch(() => false)
            .finally(() => {
                this.refreshRequest = null;
            });

        return this.refreshRequest;
    }

    private send(method: Method, endpoint: string, body?: unknown): Promise<Response> {
        const isFile = body instanceof FormData;

        return fetch(`${BASE_URL}${endpoint}`, {
            method,
            headers: body === undefined || isFile ? undefined : { "Content-Type": "application/json" },
            body: body === undefined ? undefined : isFile ? body : JSON.stringify(body)
        });
    }
}

export const apiClient = new ApiClient();
