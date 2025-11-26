import express from "express";
import Author from "../models/Author";
import { AuthorSchema } from "../validation/AuthorValidation";

const router = express.Router();

// Create Author
router.post("/", async (req, res) => {
  const validation = AuthorSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      error: validation.error.issues[0].message
    });
  }

  try {
    const author = await Author.create(validation.data);
    res.json(author);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// Get all Authors
router.get("/", async (req, res) => {
  const authors = await Author.find();
  res.json(authors);
});

export default router;
