import type { RequestHandler } from "express";
import { NoteModel } from "../models/note.js";

export const createNote: RequestHandler = async (request, response) => {
    const note = await NoteModel.create(request.body);
    response.status(201).json(note);
};

export const readNotes: RequestHandler = async (_request, response) => {
    const notes = await NoteModel.find().sort({ createdAt: -1 });
    response.json(notes);
};

export const updateNote: RequestHandler = async (request, response) => {
    const note = await NoteModel.findByIdAndUpdate(
        request.params.id,
        request.body,
        {
            new: true,
            runValidators: true,
        }
    );

    if (!note) {
        response.status(404).json({ message: "Note not found" });
        return;
    }

    response.json(note);
};

export const deleteNote: RequestHandler = async (request, response) => {
    const note = await NoteModel.findByIdAndDelete(request.params.id);

    if (!note) {
        response.status(404).json({ message: "Note not found" });
        return;
    }

    response.status(204).send();
};
