import express from "express";
import { config } from "dotenv";
import router from "./routers/index.js";

config();

const app = express();

app.use(express.json());
app.use(router);

const PORT = process.env.PORT || 2323; 
app.listen(PORT, () => 
    console.log("Server is running on port " + PORT)
);