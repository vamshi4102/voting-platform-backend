import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from "./src/config/db.js";
import userRouter from './src/routes/userRoute.js';
import pollsRouter from './src/routes/pollRoutes.js';
import voteRouter from './src/routes/voteRoutes.js';
dotenv.config();

const app = express();

// connect db
await connectDB();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => res.send("server is running"));
app.use("/api/user",userRouter);
app.use("/api/polls",pollsRouter);
app.use("/api/vote",voteRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
