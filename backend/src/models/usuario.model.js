// Model: acesso a tabela "usuarios" no PostgreSQL
const pool = require("../config/db");

async function listarTodos() {
  const resultado = await pool.query(`SELECT * FROM usuarios ORDER BY id`);
  return resultado.rows;
}

module.exports = { listarTodos };
