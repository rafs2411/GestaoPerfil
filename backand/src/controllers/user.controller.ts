import type { Request, Response } from "express";
import { pool } from "../config/database.js";

// ==========================================
// C - CREATE
// ==========================================
export const criarUsuario = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { nome, email, telefones, enderecos } = req.body as {
    nome: string;
    email: string;
    telefones?: string[];
    enderecos?: {
      rua: string;
      numero: string;
      cidade: string;
    }[];
  };


  if (!nome || !email) {
    res.status(400).json({ error: "Nome e e-mail são obrigatórios." });
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    res.status(400).json({ error: "Formato de e-mail inválido." });
    return;
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [existing]: any = await connection.execute(
      "SELECT id FROM users WHERE email = ?",
      [email],
    );

    if (existing.length > 0) {
      await connection.rollback();
      res.status(400).json({ error: "Este e-mail já está cadastrado." });
      return;
    }

    const [userResult]: any = await connection.execute(
      "INSERT INTO users (nome, email) VALUES (?, ?)",
      [nome, email],
    );

    const userId = userResult.insertId;

    if (telefones && telefones.length > 0) {
      for (const tel of telefones) {
        if (tel.trim()) {
          await connection.execute(
            "INSERT INTO telefone (user_id, numero) VALUES (?, ?)",
            [userId, tel.trim()],
          );
        }
      }
    }

    if (enderecos && enderecos.length > 0) {
      for (const end of enderecos) {
        await connection.execute(
          "INSERT INTO endereco (user_id, rua, numero, cidade) VALUES (?, ?, ?, ?)",
          [userId, end.rua, end.numero, end.cidade],
        );
      }
    }

    await connection.commit();

    res.status(201).json({
      message: "Usuário criado com sucesso!",
      userId,
    });
  } catch (error) {
    await connection.rollback();

    res.status(500).json({
      error: "Erro ao criar usuário.",
      details: String(error),
    });
  } finally {
    connection.release();
  }
};

// ==========================================
// R - READ ALL
// ==========================================
export const listarTodosUsuarios = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  try {
    const [usuarios]: any = await pool.execute(
      `SELECT 
        u.id,
        u.nome,
        u.email,
        (SELECT COUNT(*) FROM telefone t WHERE t.user_id = u.id) AS qtd_telefones,
        (SELECT COUNT(*) FROM endereco e WHERE e.user_id = u.id) AS qtd_enderecos
      FROM users u
      ORDER BY u.id DESC`,
    );

    res.status(200).json(usuarios);
  } catch (error) {
    res.status(500).json({
      error: "Erro ao listar usuários.",
      details: String(error),
    });
  }
};

// ==========================================
// R - READ ONE
// ==========================================
export const obterUsuario = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  try {
    const [usuarios]: any = await pool.execute(
      "SELECT id, nome, email FROM users WHERE id = ?",
      [id],
    );

    if (usuarios.length === 0) {
      res.status(404).json({ error: "Usuário não encontrado." });
      return;
    }

    const [telefones]: any = await pool.execute(
      "SELECT id, numero FROM telefone WHERE user_id = ?",
      [id],
    );

    const [enderecos]: any = await pool.execute(
      "SELECT id, rua, numero, cidade FROM endereco WHERE user_id = ?",
      [id],
    );

    res.status(200).json({
      ...usuarios[0],
      telefones,
      enderecos,
    });
  } catch (error) {
    res.status(500).json({
      error: "Erro ao obter usuário.",
      details: String(error),
    });
  }
};

// Update Rafa
export const atualizarUsuario = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  const { nome, email, telefones, enderecos } = req.body as {
    nome: string;
    email: string;
    telefones?: string[];
    enderecos?: {
      rua: string;
      numero: string;
      cidade: string;
    }[];
  };

  if (!nome || !email) {
    res.status(400).json({ error: "Nome e e-mail são obrigatórios." });
    return;
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    await connection.execute(
      "UPDATE users SET nome = ?, email = ? WHERE id = ?",
      [nome, email, id],
    );

    await connection.execute("DELETE FROM telefone WHERE user_id = ?", [id]);

    if (telefones && telefones.length > 0) {
      for (const tel of telefones) {
        if (tel.trim()) {
          await connection.execute(
            "INSERT INTO telefone (user_id, numero) VALUES (?, ?)",
            [id, tel.trim()],
          );
        }
      }
    }

    await connection.execute("DELETE FROM endereco WHERE user_id = ?", [id]);

    if (enderecos && enderecos.length > 0) {
      for (const end of enderecos) {
        await connection.execute(
          "INSERT INTO endereco (user_id, rua, numero, cidade) VALUES (?, ?, ?, ?)",
          [id, end.rua, end.numero, end.cidade],
        );
      }
    }

    await connection.commit();

    res.status(200).json({
      message: "Usuário atualizado com sucesso!",
    });
  } catch (error) {
    await connection.rollback();

    res.status(500).json({
      error: "Erro ao atualizar usuário.",
      details: String(error),
    });
  } finally {
    connection.release();
  }
};

// ==========================================
// D - DELETE
// ==========================================
export const excluirUsuario = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    await connection.execute("DELETE FROM telefone WHERE user_id = ?", [id]);
    await connection.execute("DELETE FROM endereco WHERE user_id = ?", [id]);
    await connection.execute("DELETE FROM users WHERE id = ?", [id]);

    await connection.commit();

    res.status(200).json({
      message: "Usuário excluído com sucesso.",
    });
  } catch (error) {
    await connection.rollback();

    res.status(500).json({
      error: "Erro ao excluir usuário.",
      details: String(error),
    });
  } finally {
    connection.release();
  }
};

// ==========================================
// AUTH - Simular Login
// ==========================================
export const simularLogin = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { userId } = req.body as { userId?: number };

    const query = userId
      ? "SELECT id, nome FROM users WHERE id = ? LIMIT 1"
      : "SELECT id, nome FROM users ORDER BY id ASC LIMIT 1";

    const params = userId ? [userId] : [];

    const [usuarios]: any = await pool.execute(query, params);

    if (usuarios.length > 0) {
      const user = usuarios[0];

      res.status(200).json({
        message: "Login simulado",
        userId: user.id,
        nome: user.nome,
      });
    } else {
      res.status(404).json({
        error: "Nenhum usuário no banco. Crie um primeiro.",
      });
    }
  } catch (error) {
    res.status(500).json({
      error: "Erro de servidor.",
      details: String(error),
    });
  }
};