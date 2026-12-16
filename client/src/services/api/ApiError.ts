import { getErrorMessage } from "./errorMessages";
import type { ProblemDetails } from "./types";

export class ApiError extends Error {
    readonly status: number;
    readonly code: string;
    readonly fieldErrors: Record<string, string>;

    constructor(status: number, code: string, errors: Record<string, string[]> = {}) {
        super(getErrorMessage(code));
        this.status = status;
        this.code = code;
        this.fieldErrors = Object.fromEntries(
            Object.entries(errors).map(([field, codes]) => [field, getErrorMessage(codes[0])]),
        );
    }

    static async fromResponse(response: Response): Promise<ApiError> {
        const problem: ProblemDetails | null = await response.json().catch(() => null);
        return new ApiError(response.status, problem?.code ?? "common.unexpected", problem?.errors);
    }
}
