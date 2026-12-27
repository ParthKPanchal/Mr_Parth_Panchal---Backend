import type { Request, Response, NextFunction } from "express";
import type { ZodType } from "zod";

type ValidationSource = "body" | "query" | "params";

export const validate = (
  schema: ZodType,
  source: ValidationSource = "body",
) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
      res.status(400).json({
        success: false,
        message: "Validation Failed",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
      return;
    }

    if (source === "body") {
      req.body = result.data;
    } else {
      res.locals.validatedData = result.data;
    }

    next();
  };
};
