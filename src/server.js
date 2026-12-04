import express from "express";
import { config } from "dotenv";
import adminRouter from "./routers/admins.js";

config();

const app = express();

// JSON ma'lumotlarni o'qish uchun middleware
app.use(express.json());

// Routerlarni ulash
app.use(adminRouter);

const PORT = process.env.PORT || 2323;
app.listen(PORT, () => 
    console.log("Server is running on port " + PORT)
);