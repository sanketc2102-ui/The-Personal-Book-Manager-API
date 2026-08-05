import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./db/dbConnection.js";

dotenv.config({
  path: "./.env",
});

const PORT = process.env.PORT || 8000;

connectDB()
  .then(() => {
    app.listen(PORT, () =>
      console.log(`server is running on port http://localhost:${PORT}`),
    );
  })
  .catch((err) => {
    console.log(err);
  });
