import ENV from "./env.js";
import mongoose from "mongoose";
export default async function () {
    try {
        await mongoose.connect(ENV.MONGO_URL);
        console.log("connected to Mongodb successfully");
    }
    catch (err) {
        console.log("Failed to connect to Mongodb", err);
        console.log("shutting the server");
        process.exit(1);
    }
}
//# sourceMappingURL=db.js.map