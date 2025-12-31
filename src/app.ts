import express from "express";
import profileRoutes from "./routes/profileRoutes";

const app = express();

app.use(express.json()); // VERY IMPORTANT
app.use("/profiles", profileRoutes);

export default app;
