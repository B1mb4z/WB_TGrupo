// Model: acesso a tabela "tarefas" no PostgreSQL
const pool = require("../config/db");

async function listarTodas() {
  const resultado = await pool.query(
    `SELECT t.*, u.nome AS usuario_nome
     FROM tarefas t
     LEFT JOIN usuarios u ON u.id = t.usuario_id
     ORDER BY t.id`
  );
  return resultado.rows;
}

async function buscarPorId(id) {
  const resultado = await pool.query(
    `SELECT t.*, u.nome AS usuario_nome
     FROM tarefas t
     LEFT JOIN usuarios u ON u.id = t.usuario_id
     WHERE t.id = $1`,
    [id]
  );
  return resultado.rows[0];
}

async function criar({ titulo, descricao, status, prazo, usuario_id }) {
  const resultado = await pool.query(
    `INSERT INTO tarefas (titulo, descricao, status, prazo, usuario_id)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [titulo, descricao || null, status || "pendente", prazo || null, usuario_id]
  );
  return resultado.rows[0];
}

async function atualizar(id, { titulo, descricao, status, prazo, usuario_id }) {
  const resultado = await pool.query(
    `UPDATE tarefas
     SET titulo = $1, descricao = $2, status = $3, prazo = $4, usuario_id = $5
     WHERE id = $6
     RETURNING *`,
    [titulo, descricao || null, status || "pendente", prazo || null, usuario_id, id]
  );
  return resultado.rows[0];
}

async function apagar(id) {
  const resultado = await pool.query(`DELETE FROM tarefas WHERE id = $1 RETURNING *`, [id]);
  return resultado.rows[0];
}

module.exports = { listarTodas, buscarPorId, criar, atualizar, apagar };
