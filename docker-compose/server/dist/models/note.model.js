import { model, Schema } from "mongoose";
const noteSchema = new Schema({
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
}, { timestamps: true });
const NoteModel = model("Note", noteSchema);
export default NoteModel;
//# sourceMappingURL=note.model.js.map