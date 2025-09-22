import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import agentRouter from "./routes/agentRoute.js";
import adminRouter from "./routes/adminRoute.js";
import playerRouter from "./routes/playerRoute.js";
import depositRouter from "./routes/depositRoute.js";

//App config
const app = express();
const port = process.env.PORT || 4000;

//Connect MongoDB
connectDB();

//middleware
app.use(express.json());
app.use(cors());

//api endpoints
app.use("/api/agent", agentRouter);
app.use("/api/admin", adminRouter);
app.use("/api/player", playerRouter);
app.use("/api/deposit", depositRouter);

app.get("/", (req, res) => {
  res.send("API is Working");
});

app.listen(port, () => console.log("Server is running on port:", port));
