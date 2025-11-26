import express from "express";
import Book from "../models/Book";
import { BookSchema } from "../validation/BookValidation";

const router = express.Router();

// Create Book
router.post("/", async (req, res) => {
  const validation = BookSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      error: validation.error.issues[0].message
    });
  }

  try {
    const book = await Book.create(validation.data);
    res.json(book);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// Get all books
router.get("/", async (req, res) => {
  const books = await Book.find().populate("author");
  res.json(books);
});

export default router;
