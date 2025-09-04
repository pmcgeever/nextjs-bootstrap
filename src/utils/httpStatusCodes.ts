/**
 * HTTP status code constants for use throughout the application.
 */
export const HTTP_STATUS_OK = 200;
export const HTTP_STATUS_BAD_REQUEST = 400;
export const HTTP_STATUS_INTERNAL_SERVER_ERROR = 500;

export type HttpStatusCode =
  | typeof HTTP_STATUS_OK
  | typeof HTTP_STATUS_BAD_REQUEST
  | typeof HTTP_STATUS_INTERNAL_SERVER_ERROR;
