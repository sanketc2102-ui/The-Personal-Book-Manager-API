import User from "../model/userSchema.js";
import Book from "../model/bookSchema.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";

const addBook = async (req, res) => {
  const { title, author, tags, status } = req.body;
  console.log(req.user);

  const book = await Book.create({
    title,
    author,
    tags: tags || [],
    status: status || "want-to-read",
    user: req.user._id,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, book, "Book added successfully"));
};

const getBooks = async (req, res) => {};

const updateBook = async (req, res) => {};

const deleteBook = async (req, res) => {};

export { addBook, getBooks, updateBook, deleteBook };
