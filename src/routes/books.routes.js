import { Router } from "express";
import {
  addBook,
  deleteBook,
  getBooks,
  updateBook,
} from "../controllers/books.controllers.js";
import { verifyJwt } from "../middlewares/auth.middleware.js";

const router = Router();

router.use(verifyJwt);

router.route("/").get(addBook).post(getBooks);

router.route("/:id").put(updateBook).delete(deleteBook);

export default router;
