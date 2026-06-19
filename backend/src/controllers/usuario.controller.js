// Controller: funcoes do recurso "usuarios"
const usuarioModel = require("../models/usuario.model");

async function listar(req, res, next) {
  try {
    const usuarios = await usuarioModel.listarTodos();
    res.json(usuarios);
  } catch (erro) {
    next(erro);
  }
}

async function criar(req, res, next) {
  try {
    const novoUsuario = await usuarioModel.criar(req.body);
    res.status(201).json(novoUsuario);
  } catch (erro) {
    if (erro.code === "23505") {
      return res.status(409).json({ mensagem: "Ja existe um cadastro com este email." });
    }
    next(erro);
  }
}

module.exports = { listar, criar };
