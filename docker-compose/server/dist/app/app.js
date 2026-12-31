import express from "express";
import morgan from "morgan";
import notesRouter from "../routes/notes.routes.js";
import sendResponse from "../utils/response.utils.js";
const app = express();
app.use(morgan("dev"));
app.use(express.json());
app.use("/api/notes", notesRouter);
app.get("/api/health", (req, res) => {
    sendResponse(res, 200, "OK");
});
export default app;
//# sourceMappingURL=app.js.map