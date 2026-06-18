// Controller: funcoes do recurso "usuarios" (apenas leitura, usado para atribuir tarefas)
const usuarioModel = require("../models/usuario.model");

async function listar(req, res, next) {
  try {
    const usuarios = await usuarioModel.listarTodos();
    res.json(usuarios);
  } catch (erro) {
    next(erro);
  }
}

module.exports = { listar };
