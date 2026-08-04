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

const getBooks = async (req, res) => {
  const { status, tag } = req.query;

  const filter = { user: req.user._id };

  if (status) {
    filter.status = status;
  }

  if (tag) {
    filter.tags = { $in: [tag] };
  }

  const books = await Book.find(filter).sort({ createdAt: -1 });

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        totalBooks: books.length,
        books,
      },
      "Books fetched successfully",
    ),
  );
};

const updateBook = async (req, res) => {
  const { id } = req.params;
  const { title, author, tags, status } = req.body;

  const book = await Book.findOne({ _id: id, user: req.user._id });

  if (!book) {
    throw new ApiError(404, "Book not found");
  }

  if (title !== undefined) book.title = title;
  if (author !== undefined) book.author = author;
  if (tags !== undefined) book.tags = tags;
  if (status !== undefined) book.status = status;

  await book.save();

  return res
    .status(200)
    .json(new ApiResponse(200, book, "Book updated successfully"));
};

const deleteBook = async (req, res) => {
  const { id } = req.params;

  const book = await Book.findOneAndDelete({ _id: id, user: req.user._id });

  if (!book) {
    throw new ApiError(404, "Book not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, book, "Book deleted successfully"));
};

export { addBook, getBooks, updateBook, deleteBook };
