import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

// ✅ Log first (outside Sequelize)
console.log("Using DB:", process.env.DB_NAME);

const sequelize = new Sequelize(
  process.env.DB_NAME as string,
  process.env.DB_USER as string,
  process.env.DB_PASSWORD as string,
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
    logging: false,
  }
);

export default sequelize;
