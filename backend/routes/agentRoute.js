import express from "express";
import agentAuth from "../middleware/agentAuth.js";
import {
  loginAgent,
  registerAgent,
  getAllAgents,
  resetAgentPassword,
} from "../controller/agentController.js";

const agentRouter = express.Router();

agentRouter.get("/getall", getAllAgents);

agentRouter.post("/register", registerAgent);
agentRouter.post("/login", loginAgent);
agentRouter.post("/reset", resetAgentPassword);

export default agentRouter;
