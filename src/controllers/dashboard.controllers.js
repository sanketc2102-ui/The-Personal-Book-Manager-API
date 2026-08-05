import Book from "../model/bookSchema.js";
import { ApiResponse } from "../utils/apiResponse.js";

const MONTH_LABELS = [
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

  // Line chart — last 6 real calendar months (oldest -> newest), ending
  // with the current month. Handles year rollover correctly (e.g. a
  // window spanning Nov/Dec into Jan of the next year).
  const now = new Date();

  const last6Months = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    last6Months.push({ year: d.getFullYear(), month: d.getMonth() });
  }

  // cumulative, all-time: "how many books existed by the end of this month"
  const readingProgress = last6Months.map(({ year, month }) => {
    const endOfMonth = new Date(year, month + 1, 1); // exclusive upper bound

    const cumulativeCount = books.filter(
      (book) => new Date(book.createdAt) < endOfMonth,
    ).length;

    const label =
      year === now.getFullYear()
        ? MONTH_LABELS[month]
        : `${MONTH_LABELS[month]} ${String(year).slice(2)}`;

    return {
      month: label,
      books: cumulativeCount,
    };
  });

  // Average books added per month, based on the same 6-month window
  const windowStart = new Date(last6Months[0].year, last6Months[0].month, 1);

  const booksAddedInWindow = books.filter(
    (book) => new Date(book.createdAt) >= windowStart,
  ).length;

  const avgBooksPerMonth = Number((booksAddedInWindow / 6).toFixed(1));

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        stats: {
          totalBooks,
          completed,
          reading,
          wantToRead,
          avgBooksPerMonth,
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
