/**
 * Standard operational API error with HTTP status code and optional details.
 */
export class ApiError extends Error {
  constructor(statusCode, message = 'Something went wrong', details = null) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    this.success = false;
    Error.captureStackTrace(this, this.constructor);
  }
}
