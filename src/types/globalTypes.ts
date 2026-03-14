/* ---------- Global ---------- */

export interface ApiResponse<T> {
  statusCode: number;
  data: T;
}

export interface ApiErrorResponse {
  message: string;
  statusCode?: number;
  errors?: string[];
}

export interface EmptyResponse {
  message: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    totalPages: number;
    totalItems: number;
  };
}
