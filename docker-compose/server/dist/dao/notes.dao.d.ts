import { type Note } from "../models/note.model.js";
declare class NotesDao {
    create(note: Note): Promise<import("mongoose").Document<unknown, {}, Note, {}, import("mongoose").DefaultSchemaOptions> & Note & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(): import("mongoose").Query<(import("mongoose").Document<unknown, {}, Note, {}, import("mongoose").DefaultSchemaOptions> & Note & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[], import("mongoose").Document<unknown, {}, Note, {}, import("mongoose").DefaultSchemaOptions> & Note & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, Note & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "find", {}, Note & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    findById(id: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, Note, {}, import("mongoose").DefaultSchemaOptions> & Note & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null, import("mongoose").Document<unknown, {}, Note, {}, import("mongoose").DefaultSchemaOptions> & Note & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, Note & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "findOne", {}, Note & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    updateById(id: string, updates: Partial<Note>): import("mongoose").Query<(import("mongoose").Document<unknown, {}, Note, {}, import("mongoose").DefaultSchemaOptions> & Note & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null, import("mongoose").Document<unknown, {}, Note, {}, import("mongoose").DefaultSchemaOptions> & Note & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, Note & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "findOneAndUpdate", {}, Note & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    deleteById(id: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, Note, {}, import("mongoose").DefaultSchemaOptions> & Note & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null, import("mongoose").Document<unknown, {}, Note, {}, import("mongoose").DefaultSchemaOptions> & Note & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, Note & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "findOneAndDelete", {}, Note & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
}
export default NotesDao;
//# sourceMappingURL=notes.dao.d.ts.map