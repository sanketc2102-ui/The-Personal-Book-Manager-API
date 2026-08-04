import { Router } from "express";
import {
  addBook,
  deleteBook,
  getBooks,
  updateBook,
} from "../controllers/books.controllers.js";
import { verifyJwt } from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validator.middleware.js";
import {
  addBookValidator,
  deleteBookValidator,
  getBooksValidator,
  updateBookValidator,
} from "../validators/books.validators.js";

const router = Router();

router.use(verifyJwt);

router
  .route("/")
  .get(getBooksValidator, validate, getBooks)
  .post(addBookValidator, validate, addBook);

router
  .route("/:id")
  .put(updateBookValidator, validate, updateBook)
  .delete(deleteBookValidator, validate, deleteBook);

export default router;
