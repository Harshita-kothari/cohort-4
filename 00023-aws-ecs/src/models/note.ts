import { model, Schema } from "mongoose";

export interface Note {
    title: string;
    content: string;
    createdAt: Date;
    updatedAt: Date;
}

const noteSchema = new Schema<Note>(
    {
        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true,
        },
        content: {
            type: String,
            required: [true, "Content is required"],
            trim: true,
        },
    },
    {
        timestamps: true,
    }
);

export const NoteModel = model<Note>("Note", noteSchema);
