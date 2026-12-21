// Validates req[source] with a Zod schema and stores the result in req.validated[source].
// Usage: validate(schema) or validate(schema, "params"). Controllers read req.validated, never req.body.
export const validate = (schema, source = "body") => (req, res, next) => {
  const result = schema.safeParse(req[source]);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: result.error.issues.map((issue) => ({ path: issue.path, message: issue.message })),
    });
  }

  req.validated = { ...req.validated, [source]: result.data };

  return next();
};
