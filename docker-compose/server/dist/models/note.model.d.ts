export interface Note {
    title: string;
    content: string;
}
declare const NoteModel: import("mongoose").Model<Note, {}, {}, {}, import("mongoose").Document<unknown, {}, Note, {}, import("mongoose").DefaultSchemaOptions> & Note & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, Note & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export default NoteModel;
//# sourceMappingURL=note.model.d.ts.map