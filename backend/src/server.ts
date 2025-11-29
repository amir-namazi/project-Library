import express, { Request, Response } from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import mysqlBookRoutes from "./sql/routes/books.sql.routes";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ❗ این خط مشکل داشت — پرانتز و ; اضافه شد
app.use("/sql/books", mysqlBookRoutes);

// MongoDB
mongoose
  .connect(process.env.MONGO_URI as string)
  .then(() => console.log("MongoDB Connected ✔️"))
  .catch((err) => console.log(err));

// Routes
import authorRoutes from "./routes/authors";
import bookRoutes from "./routes/books";

app.use("/authors", authorRoutes);
app.use("/books", bookRoutes);

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "API is working" });
});

app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});
