import { Router } from "express";
import { createNote, deleteNote, getNote, getNotes, updateNote } from "../controllers/notes.controller.js";
const notesRouter = Router();
notesRouter.route("/")
    .post(createNote)
    .get(getNotes);
notesRouter.route("/:id")
    .get(getNote)
    .put(updateNote)
    .patch(updateNote)
    .delete(deleteNote);
export default notesRouter;
//# sourceMappingURL=notes.routes.js.map