import { Router, Request, Response } from "express";
import Book from "../models/Book";

const router = Router();

router.post("/", async (req: Request, res: Response) => {
  try {
    const book = await Book.create(req.body);
    res.json(book);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/", async (req: Request, res: Response) => {
  const books = await Book.find().populate("author");
  res.json(books);
});

export default router;
