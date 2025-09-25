import express from "express";
import { secure } from "../middleware/auth.js";
import {createPoll, getPolls} from "../controllers/pollsController.js"

const pollsRouter = express.Router();
pollsRouter.post("/create",secure,createPoll);
pollsRouter.get("/list",secure,getPolls);

export default pollsRouter;
