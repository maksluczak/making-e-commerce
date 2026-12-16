export interface PagedResponse<T> {
    items: T[];
    page: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
}

export interface ProblemDetails {
    status?: number;
    code?: string;
    detail?: string;
    traceId?: string;
    errors?: Record<string, string[]>;
}
