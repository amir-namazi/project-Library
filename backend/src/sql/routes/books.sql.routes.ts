import express from "express";
import { BookService } from "../services/BookService";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const book = await BookService.createBook(req.body);
    res.json(book);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  const books = await BookService.getBooks();
  res.json(books);
});

export default router;
