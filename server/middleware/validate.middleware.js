import { ApiError } from '../utils/ApiError.js';
import { sanitizeObject } from '../utils/sanitize.js';

/**
 * Validates request body/query/params using a Zod schema and strips Mongo operators.
 */
export const validate = (schema, source = 'body') => (req, _res, next) => {
  const sanitized = sanitizeObject(req[source]);
  const result = schema.safeParse(sanitized);

  if (!result.success) {
    const details = result.error.issues.map((issue) => ({
      path: issue.path.join('.'),
      message: issue.message,
    }));
    return next(new ApiError(400, 'Validation failed', details));
  }

  req[source] = result.data;
  next();
};
