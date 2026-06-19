// Model: acesso a tabela "usuarios" no PostgreSQL
const pool = require("../config/db");

async function listarTodos() {
  const resultado = await pool.query(`SELECT * FROM usuarios ORDER BY id`);
  return resultado.rows;
}

async function criar({ nome, email }) {
  const resultado = await pool.query(
    `INSERT INTO usuarios (nome, email) VALUES ($1, $2) RETURNING *`,
    [nome, email]
  );
  return resultado.rows[0];
}

module.exports = { listarTodos, criar };
