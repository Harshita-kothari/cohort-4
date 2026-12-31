import { Router } from "express";
import {
    createNote,
    deleteNote,
    readNotes,
    updateNote,
} from "../controllers/noteController.js";

export const noteRouter = Router();

noteRouter.post("/", createNote);
noteRouter.get("/", readNotes);
noteRouter.put("/:id", updateNote);
noteRouter.delete("/:id", deleteNote);
