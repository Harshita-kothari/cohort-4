import { isValidObjectId } from "mongoose";
import type { RequestHandler } from "express";
import NotesDao from "../dao/notes.dao.js";
import type { Note } from "../models/note.model.js";
import sendResponse from "../utils/response.utils.js";

const notesDao = new NotesDao();

function isNoteBody(body: unknown): body is Note {
    if (typeof body !== "object" || body === null) {
        return false;
    }

    const note = body as Record<string, unknown>;
    return typeof note.title === "string"
        && note.title.trim().length > 0
        && typeof note.content === "string"
        && note.content.trim().length > 0;
}

function isNoteUpdate(body: unknown): body is Partial<Note> {
    if (typeof body !== "object" || body === null) {
        return false;
    }

    const updates = body as Record<string, unknown>;
    const hasTitle = Object.hasOwn(updates, "title");
    const hasContent = Object.hasOwn(updates, "content");

    return (hasTitle || hasContent)
        && (!hasTitle || (typeof updates.title === "string" && updates.title.trim().length > 0))
        && (!hasContent || (typeof updates.content === "string" && updates.content.trim().length > 0));
}

export const createNote: RequestHandler = async (req, res) => {
    if (!isNoteBody(req.body)) {
        sendResponse(res, 400, "Title and content are required");
        return;
    }

    const note = await notesDao.create({
        title: req.body.title.trim(),
        content: req.body.content.trim()
    });
    sendResponse(res, 201, "Note created successfully", note);
};

export const getNotes: RequestHandler = async (_req, res) => {
    const notes = await notesDao.findAll();
    sendResponse(res, 200, "Notes retrieved successfully", notes);
};

export const getNote: RequestHandler = async (req, res) => {
    const id = req.params.id;
    if (typeof id !== "string" || !isValidObjectId(id)) {
        sendResponse(res, 400, "Invalid note ID");
        return;
    }

    const note = await notesDao.findById(id);
    if (!note) {
        sendResponse(res, 404, "Note not found");
        return;
    }

    sendResponse(res, 200, "Note retrieved successfully", note);
};

export const updateNote: RequestHandler = async (req, res) => {
    const id = req.params.id;
    if (typeof id !== "string" || !isValidObjectId(id)) {
        sendResponse(res, 400, "Invalid note ID");
        return;
    }

    if (!isNoteUpdate(req.body)) {
        sendResponse(res, 400, "At least one non-empty title or content field is required");
        return;
    }

    const updates: Partial<Note> = {};
    if (typeof req.body.title === "string") {
        updates.title = req.body.title.trim();
    }
    if (typeof req.body.content === "string") {
        updates.content = req.body.content.trim();
    }

    const note = await notesDao.updateById(id, updates);
    if (!note) {
        sendResponse(res, 404, "Note not found");
        return;
    }

    sendResponse(res, 200, "Note updated successfully", note);
};

export const deleteNote: RequestHandler = async (req, res) => {
    const id = req.params.id;
    if (typeof id !== "string" || !isValidObjectId(id)) {
        sendResponse(res, 400, "Invalid note ID");
        return;
    }

    const note = await notesDao.deleteById(id);
    if (!note) {
        sendResponse(res, 404, "Note not found");
        return;
    }

    sendResponse(res, 200, "Note deleted successfully", note);
};
