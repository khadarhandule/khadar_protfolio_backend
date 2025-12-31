import express from "express";
import dotenv from "dotenv";
import sequelize from "./config/database";
import profileRoutes from "./routes/profileRoutes";

dotenv.config();

const app = express();
app.use(express.json());

// Register routes
app.use("/profiles", profileRoutes);

// Set the port
const PORT = process.env.PORT || 5000;

// ======================
// ✅ DATABASE CONNECTION
// ======================
const startServer = async () => {
  try {
    // 1️⃣ Authenticate the database connection
    await sequelize.authenticate();
    console.log("✅ Database connected");

    // 2️⃣ Sync models (creates tables if not exists)
    await sequelize.sync({ alter: false }); // safe: no data loss
    console.log("✅ Models synced");

    // 3️⃣ Start Express server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Unable to start server:", error);
  }
};

// Call the async function to start everything
startServer();
