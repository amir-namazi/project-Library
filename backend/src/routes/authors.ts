import { Router, Request, Response } from "express";
import Author from "../models/Author";

const router = Router();

// Create Author
router.post("/", async (req: Request, res: Response) => {
  try {
    const author = await Author.create(req.body);
    res.json(author);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// Get All Authors
router.get("/", async (req: Request, res: Response) => {
  const authors = await Author.find();
  res.json(authors);
});

export default router;
