import express from "express";
import cors from "cors";
import userRoutes from "./routes/user.routes.js";
import { pool } from "./config/database.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", userRoutes);

async function testarConexao() {
  try {
    const [rows] = await pool.query("SELECT 1 + 1 AS resultado");
    console.log("✅ Conectado ao MySQL com sucesso!", rows);
  } catch (error) {
    console.error("❌ Erro ao conectar no MySQL:", error);
  }
}

testarConexao();

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}/api`);
});
