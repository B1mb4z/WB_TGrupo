// Rotas do recurso "tarefas"
const express = require("express");
const router = express.Router();

const tarefaController = require("../controllers/tarefa.controller");
const { validarTarefa } = require("../middleware/validation.middleware");
const autenticar = require("../middleware/auth.middleware");

// Rotas publicas de leitura
router.get("/", tarefaController.listar);
router.get("/:id", tarefaController.buscar);

// Rotas privadas (precisam de Bearer token) + validacao dos dados
router.post("/", autenticar, validarTarefa, tarefaController.criar);
router.put("/:id", autenticar, validarTarefa, tarefaController.atualizar);
router.delete("/:id", autenticar, tarefaController.apagar);

module.exports = router;
