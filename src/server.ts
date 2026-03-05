import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

import { testDatabaseConnection } from "./database/connection";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import photoRoutes from "./routes/photoRoutes";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/photos", photoRoutes);
app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) => {
  res.send("API rodando com sucesso!");
});

async function startServer() {
  await testDatabaseConnection();

  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`);
  });
}

startServer();
