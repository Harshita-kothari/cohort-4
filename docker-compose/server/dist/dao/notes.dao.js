import NoteModel, {} from "../models/note.model.js";
class NotesDao {
    create(note) {
        return NoteModel.create(note);
    }
    findAll() {
        return NoteModel.find().sort({ createdAt: -1 });
    }
    findById(id) {
        return NoteModel.findById(id);
    }
    updateById(id, updates) {
        return NoteModel.findByIdAndUpdate(id, { $set: updates }, { new: true, runValidators: true });
    }
    deleteById(id) {
        return NoteModel.findByIdAndDelete(id);
    }
}
export default NotesDao;
//# sourceMappingURL=notes.dao.js.map