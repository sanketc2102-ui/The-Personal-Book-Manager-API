import { ApiError } from "../utils/apiError.js";
import { validationResult } from "express-validator";

function validate(req, res, next) {
  const result = validationResult(req);

  if (result.isEmpty()) {
    return next();
  }

  const extractedErrors = result.array().map((error) => ({
    [error.path]: error.msg,
  }));

  return next(new ApiError(422, "Received data is not valid", extractedErrors));
}

export default validate;
