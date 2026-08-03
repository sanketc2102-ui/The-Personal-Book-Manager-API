import express from "express";
import cors from "cors";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ limit: "16kb", extended: true }));
app.use(express.static("public"));

// CORS Configuration
app.use(cors());

// Gloable Error handling
app.use(errorHandler);

export default app;
