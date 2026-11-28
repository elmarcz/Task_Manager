import { createError } from "../libs/httpError.js";

/**
 * This middleware validates HTTP requests (login, register, etc.) using the Zod schemas (from ./schemas)
 * Supports validating 'body', 'params', or 'query' targets.
 *
 * @param {import("zod").ZodType} schema - The Zod schema to validate against.
 * @param {"body" | "params" | "query"} target - The request property to validate (default: "body").
 */
export const validateSchema = (schema, target = "body") => async (req, res, next) => {
    // safeParse evaluates without throwing exceptions
    const result = await schema.safeParseAsync(req[target]);

    // Intercepts Zod validation failures and returns a 400 Bad Request with formatted error messages ("./schemas").
    if (!result.success) {
        createError(
            result.error.issues.map((issue) => issue.message),
            400,
        );
    }

    // Sanitizes stripping extra unvalidated fields and applying schema transformations.
    req[target] = result.data;

    // Passes execution to the next handler/controller in the route chain upon successful validation.
    next();
};
