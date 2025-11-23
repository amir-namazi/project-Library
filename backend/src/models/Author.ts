import mongoose, { Schema, Document } from "mongoose";

export interface IAuthor extends Document {
  name: string;
  gender: "male" | "female";
  age: number;
}

const AuthorSchema = new Schema<IAuthor>({
  name: { type: String, required: true },
  gender: { type: String, enum: ["male", "female"], required: true },
  age: { type: Number, required: true },
});

export default mongoose.model<IAuthor>("Author", AuthorSchema);
