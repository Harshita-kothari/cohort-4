import express from "express";
import morgan from "morgan";
import { errorHandler } from "./middleware/errorHandler.js";
import { noteRouter } from "./routes/noteRoutes.js";
import { logger } from "./utils/logger.js";

export const app = express();

app.use(express.json());
app.use(
    morgan(":method :url :status :res[content-length] - :response-time ms", {
        stream: {
            write(message) {
                logger.log("http", message.trim());
            },
        },
    })
);

app.use("/api/notes", noteRouter);
app.get('/api/health', (_req,res)=>{

    res.status(200).json({status:"ok" });

});

app.get("/hello",(_req,res)=>{

    res.status(200).json({message:"Hello,world!"});

});
app.use((_request, response) => {
    response.status(404).json({ message: "Route not found" });
});

app.use(errorHandler);
