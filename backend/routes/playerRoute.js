import express from "express";
import {
  createPlayer,
  getAllPlayers,
  getPlayerById,
  updatePlayer,
  deletePlayer,
} from "../controller/playerController.js";

const PlaterRouter = express.Router();

PlaterRouter.post("/create", createPlayer);
PlaterRouter.get("/getall", getAllPlayers);
PlaterRouter.get("/:id", getPlayerById);
PlaterRouter.put("/:id", updatePlayer);
PlaterRouter.delete("/:id", deletePlayer);

export default PlaterRouter;
