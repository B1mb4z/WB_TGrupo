// Controller: funcoes que tratam as requisicoes do recurso "tarefas"
const tarefaModel = require("../models/tarefa.model");

async function listar(req, res, next) {
  try {
    const tarefas = await tarefaModel.listarTodas();
    res.json(tarefas);
  } catch (erro) {
    next(erro);
  }
}

async function buscar(req, res, next) {
  try {
    const tarefa = await tarefaModel.buscarPorId(req.params.id);
    if (!tarefa) {
      return res.status(404).json({ mensagem: "Tarefa nao encontrada." });
    }
    res.json(tarefa);
  } catch (erro) {
    next(erro);
  }
}

async function criar(req, res, next) {
  try {
    const novaTarefa = await tarefaModel.criar(req.body);
    res.status(201).json(novaTarefa);
  } catch (erro) {
    next(erro);
  }
}

async function atualizar(req, res, next) {
  try {
    const tarefaExistente = await tarefaModel.buscarPorId(req.params.id);
    if (!tarefaExistente) {
      return res.status(404).json({ mensagem: "Tarefa nao encontrada." });
    }
    const tarefaAtualizada = await tarefaModel.atualizar(req.params.id, req.body);
    res.json(tarefaAtualizada);
  } catch (erro) {
    next(erro);
  }
}

async function apagar(req, res, next) {
  try {
    const tarefaApagada = await tarefaModel.apagar(req.params.id);
    if (!tarefaApagada) {
      return res.status(404).json({ mensagem: "Tarefa nao encontrada." });
    }
    res.json({ mensagem: "Tarefa apagada com sucesso.", tarefa: tarefaApagada });
  } catch (erro) {
    next(erro);
  }
}

module.exports = { listar, buscar, criar, atualizar, apagar };
