const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected ✔️"))
.catch(err => console.log(err));


const authorRoutes = require('./routes/authors');
const bookRoutes = require('./routes/books');

app.use("/authors", authorRoutes);
app.use("/books", bookRoutes);

app.get("/", (req, res) => {
    res.json({ message: "API is working" });
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on http://localhost:${process.env.PORT}`);
});
