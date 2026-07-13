import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
}));
app.use(express.json());
app.get("/api/v1/health", (req, res) => {
    res.json({
        status: "success",
        message: "API is running",
    });
});
export default app;
//# sourceMappingURL=app.js.map