// Rotas do recurso "usuarios" (somente leitura)
const express = require("express");
const router = express.Router();
const usuarioController = require("../controllers/usuario.controller");
const { validarUsuario } = require("../middleware/validation.middleware");
const autenticar = require("../middleware/auth.middleware");

router.get("/", usuarioController.listar);
router.post("/", autenticar, validarUsuario, usuarioController.criar);

module.exports = router;
