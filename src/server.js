import express from "express";
import { config } from "dotenv";
import adminRouter from "./routers/admins.js";
import teacherRouter from "./routers/teachers.js";
config();

const app = express();

app.use(express.json());

app.use("/api/v1/admins", adminRouter);
app.use("/api/v1/teachers", teacherRouter);

app.use(teacherRouter);

const PORT = process.env.PORT || 2323; 
app.listen(PORT, () => 
    console.log("Server is running on port " + PORT)
);