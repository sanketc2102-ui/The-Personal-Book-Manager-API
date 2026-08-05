import express from "express";
import cors from "cors";
import { errorHandler } from "./middlewares/error.middleware.js";
import authRouter from "./routes/auth.route.js";
import booksRouter from "./routes/books.routes.js";
import dashboardRouter from "./routes/dashboard.routes.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ limit: "16kb", extended: true }));
app.use(express.static("public"));

// cookie parse
app.use(cookieParser());

// CORS Configuration
app.use(
  cors({
    origin: "http://localhost:3000/",
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),
);

// Routes
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/books", booksRouter);
app.use("/api/v1/dashboard", dashboardRouter);

// Gloable Error handling
app.use(errorHandler);

export default app;
