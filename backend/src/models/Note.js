import mongoose from "mongoose";

// create a schema
const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
); // mongoose automatically creates a createdAt and updatedAt time when { timestamps: true }

// create a model based on the schema
const Note = mongoose.model("Note", noteSchema);

export default Note;
