import { Router } from "express";
import {
  criarUsuario,
  obterUsuario,
  atualizarUsuario,
  excluirUsuario,
  simularLogin,
  listarTodosUsuarios,
} from "../controllers/user.controller.js";

const router = Router();

// Auth
router.post("/auth/login", simularLogin);

// Usuário comum
router.post("/usuarios", criarUsuario);
router.get("/usuarios/:id", obterUsuario);
router.put("/usuarios/:id", atualizarUsuario);
router.delete("/usuarios/:id", excluirUsuario);

// Administrador
router.get("/usuarios", listarTodosUsuarios);

export default router;
