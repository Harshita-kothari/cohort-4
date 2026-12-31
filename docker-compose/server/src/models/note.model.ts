import { model, Schema } from "mongoose";

export interface Note {
    title: string;
    content: string;
}

const noteSchema = new Schema<Note>(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        content: {
            type: String,
            required: true,
            trim: true
        }
    },
    { timestamps: true }
);

const NoteModel = model<Note>("Note", noteSchema);

export default NoteModel;
