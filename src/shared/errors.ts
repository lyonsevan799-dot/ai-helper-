export interface RelayError {
  code: string;
  message: string;
  details?: unknown;
}

export interface RelayFailureResponse {
  ok: false;
  error: RelayError;
}

export interface RelaySuccessResponse<T> {
  ok: true;
  data: T;
}

export type RelayResponse<T> = RelaySuccessResponse<T> | RelayFailureResponse;

export class RelayServiceError extends Error {
  public readonly code: string;
  public readonly details?: unknown;

  public constructor(code: string, message: string, details?: unknown) {
    super(message);
    this.name = 'RelayServiceError';
    this.code = code;
    this.details = details;
  }
}
