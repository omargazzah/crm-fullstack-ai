import { createHttpError } from "../utils/httpError.js";

export function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse({
      body: req.body,
      query: req.query,
      params: req.params
    });

    if (!result.success) {
      const message = result.error.issues.map((issue) => issue.message).join(", ");
      return next(createHttpError(400, message));
    }

    req.body = result.data.body;
    req.query = result.data.query;
    req.params = result.data.params;
    return next();
  };
}
