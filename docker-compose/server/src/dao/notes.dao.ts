import type { UpdateQuery } from "mongoose";
import NoteModel, { type Note } from "../models/note.model.js";

class NotesDao {
    create(note: Note) {
        return NoteModel.create(note);
    }

    findAll() {
        return NoteModel.find().sort({ createdAt: -1 });
    }

    findById(id: string) {
        return NoteModel.findById(id);
    }

    updateById(id: string, updates: Partial<Note>) {
        return NoteModel.findByIdAndUpdate(
            id,
            { $set: updates } as UpdateQuery<Note>,
            { new: true, runValidators: true }
        );
    }

    deleteById(id: string) {
        return NoteModel.findByIdAndDelete(id);
    }
}

export default NotesDao;
