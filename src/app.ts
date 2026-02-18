import "dotenv/config";
import express from "express";
import { sequelize } from "./config/config";
import { env } from "./config/config";
import router from "./routes";

const app = express();

app.use(express.json());
app.use("/api", router);

async function start() {
  try {
    await sequelize.authenticate();
    console.log("Database connected");

    await sequelize.sync({ alter: false });
    app.listen(env.port ?? 5500);
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error("Startup error:", error.message);
    } else {
      console.error("Unknown startup error");
    }
    process.exit(1);
  }
}

start();
