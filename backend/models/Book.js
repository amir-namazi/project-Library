const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    publisher: { type: String, required: true },
    image: { type: String }, 
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Author",
        required: true
    }
});

module.exports = mongoose.model("Book", BookSchema);
