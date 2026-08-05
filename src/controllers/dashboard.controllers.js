import Book from "../model/bookSchema.js";
import { ApiResponse } from "../utils/apiResponse.js";

const getDashboard = async (req, res) => {
  const userId = req.user._id;

  const books = await Book.find({ user: userId });

  // Cards
  const totalBooks = books.length;

  const completed = books.filter((book) => book.status === "completed").length;

  const reading = books.filter((book) => book.status === "reading").length;

  const wantToRead = books.filter(
    (book) => book.status === "want-to-read",
  ).length;

  // Pie chart
  const statusDistribution = [
    {
      name: "Want to Read",
      value: wantToRead,
    },
    {
      name: "Reading",
      value: reading,
    },
    {
      name: "Completed",
      value: completed,
    },
  ];

  // Horizontal bar chart
  const tagMap = {};

  books.forEach((book) => {
    book.tags.forEach((tag) => {
      tagMap[tag] = (tagMap[tag] || 0) + 1;
    });
  });

  const topTags = Object.entries(tagMap)
    .map(([tag, count]) => ({
      tag,
      count,
    }))
    .sort((a, b) => b.count - a.count);

  // Line chart
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const monthlyCount = Array(12).fill(0);

  books.forEach((book) => {
    const month = new Date(book.createdAt).getMonth();
    monthlyCount[month]++;
  });

  let running = 0;

  const readingProgress = monthlyCount.map((count, index) => {
    running += count;

    return {
      month: months[index],
      books: running,
    };
  });

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        stats: {
          totalBooks,
          completed,
          reading,
          wantToRead,
        },
        statusDistribution,
        topTags,
        readingProgress,
      },
      "Dashboard fetched successfully",
    ),
  );
};

export { getDashboard };
