// Rotas do recurso "usuarios" (somente leitura)
const express = require("express");
const router = express.Router();
const usuarioController = require("../controllers/usuario.controller");

router.get("/", usuarioController.listar);

module.exports = router;
