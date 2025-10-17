/**
 * API 공통 응답 타입
 */
export interface ApiResponse<T> {
  code: string;
  message: string;
  data: T;
}

/**
 * API 에러 응답 타입
 */
export interface ApiError {
  code: string;
  message: string;
  details?: string;
}
