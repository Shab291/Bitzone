import express from "express";
import {
  createDeposit,
  getAllDeposits,
  getDepositById,
  updateDeposit,
  deleteDeposit,
} from "../controller/depositController.js";

const depositRouter = express.Router();

depositRouter.post("/create", createDeposit);
depositRouter.get("/getall", getAllDeposits);
depositRouter.get("/:id", getDepositById);
depositRouter.put("/:id", updateDeposit);
depositRouter.delete("/:id", deleteDeposit);

export default depositRouter;
