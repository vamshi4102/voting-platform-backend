import express from "express";
import { secure } from "../middleware/auth.js";
import {InsertVote} from "../controllers/voteController.js"
const voteRouter = express.Router();
voteRouter.post("/insert",secure,InsertVote);

export default voteRouter;
