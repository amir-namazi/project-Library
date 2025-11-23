import mongoose, { Schema, Document } from "mongoose";

export interface IBook extends Document {
  title: string;
  publisher: string;
  image?: string;
  author: mongoose.Types.ObjectId;
}

const BookSchema = new Schema<IBook>({
  title: { type: String, required: true },
  publisher: { type: String, required: true },
  image: { type: String },
  author: { type: Schema.Types.ObjectId, ref: "Author", required: true },
});

export default mongoose.model<IBook>("Book", BookSchema);
