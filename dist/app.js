import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import MongoConnection from "./database/db.js";
import authrouter from "./routes/auth-route.js";
dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
app.use('/api/auth', authrouter);
const PORT = Number(process.env.PORT);
MongoConnection(String(process.env.MONGO_URI));
app.listen(PORT, () => {
    console.log(`Server runnig on port: ${PORT}`);
});
//# sourceMappingURL=app.js.map