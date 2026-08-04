import { body, query } from "express-validator";

const BOOK_STATUS = ["want-to-read", "reading", "completed"];

const addBookValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ max: 200 })
    .withMessage("Title is too long"),

  body("author")
    .trim()
    .notEmpty()
    .withMessage("Author is required")
    .isLength({ max: 100 })
    .withMessage("Author name is too long"),

  body("tags")
    .optional()
    .isArray()
    .withMessage("Tags must be an array of strings"),

  body("tags.*").optional().isString().withMessage("Each tag must be a string"),

  body("status")
    .optional()
    .isIn(BOOK_STATUS)
    .withMessage(`Status must be one of: ${BOOK_STATUS.join(", ")}`),
];

const getBooksValidator = [
  query("status")
    .optional()
    .isIn(BOOK_STATUS)
    .withMessage(`Status must be one of: ${BOOK_STATUS.join(", ")}`),

  query("tag").optional().trim().isString().withMessage("Tag must be a string"),
];

export { addBookValidator, getBooksValidator };
