const express = require('express');
const router = express.Router();
const Book = require('../models/Book');


router.post("/", async (req, res) => {
    try {
        const book = await Book.create(req.body);
        res.json(book);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


router.get("/", async (req, res) => {
    const books = await Book.find().populate("author"); 
    res.json(books);
});

module.exports = router;
