export const ServiceErrorCode = {
  NotFound: 'NOT_FOUND',
  Unauthorized: 'UNAUTHORIZED',
  Validation: 'VALIDATION',
  Conflict: 'CONFLICT',
  Network: 'NETWORK',
  Unknown: 'UNKNOWN',
} as const;

export type ServiceErrorCode =
  (typeof ServiceErrorCode)[keyof typeof ServiceErrorCode];

export interface ServiceError {
  code: ServiceErrorCode;
  message: string;
}

export interface ServiceResult<T> {
  data: T | null;
  error: ServiceError | null;
}

export function ok<T>(data: T): ServiceResult<T> {
  return { data, error: null };
}

export function fail<T>(
  code: ServiceErrorCode,
  message: string,
): ServiceResult<T> {
  return { data: null, error: { code, message } };
}
