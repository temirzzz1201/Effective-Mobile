import { Sequelize } from "sequelize";

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined in .env");
}

if (!process.env.DB_NAME || !process.env.DB_USER) {
  throw new Error("Database env variables are missing");
}

export const env = {
  port: Number(process.env.APP_PORT) || 5000,
  jwtSecret: process.env.JWT_SECRET,
};

export const sequelize = new Sequelize(
  process.env.DB_NAME!,
  process.env.DB_USER!,
  process.env.DB_PASS || "",
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql",
    logging: console.log,
  },
);
