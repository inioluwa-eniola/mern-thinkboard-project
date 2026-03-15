import Note from "../models/Note.js";

export async function getAllNotes(req, res) {
  try {
    const notes = await Note.find({}).sort({createdAt: -1}); // { createdAt: -1 } will sort in descending order (newest first)
    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
    console.error("Error in getAllNotes controller", error);
  }
}

export async function getNote(req, res) {
  try {
    const note = await Note.findById(req.params.id)
    if(!note) {
      return res.status(404).json({ message: "Note not found" })
    }
    res.status(200).json(note)
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
    console.error("Error in getAllNotes controller", error);
  }
}

export async function createNote(req, res) {
  try {
    let { title, content } = req.body;
    title = title.trim()
    content = content.trim()
    const note = new Note({ title, content });
    const savedNote = await note.save();

    res.status(201).json(savedNote);
    console.log(title, content);
  } catch (error) {
    console.error("Error in createNote controller", error);
  }
}

export async function updateNote(req, res) {
  try {
    let { title, content } = req.body;
    title = title.trim()
    content = content.trim()
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content },
      // { new: true }, deprecated using the below option instead
      { returnDocument: "after" },
    );

    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json({ message: "Note updated successfully" });
  } catch (error) {
    console.error("Error in updateNote controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function deleteNote(req, res) {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);
    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json({ message: "Note deleted successfully!" });
  } catch (error) {
    console.error("Error in deleteNote controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
