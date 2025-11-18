const express = require('express');
const router = express.Router();
const Author = require('../models/Author');


router.post("/", async (req, res) => {
    try {
        const author = await Author.create(req.body);
        res.json(author);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


router.get("/", async (req, res) => {
    const authors = await Author.find();
    res.json(authors);
});

module.exports = router;
