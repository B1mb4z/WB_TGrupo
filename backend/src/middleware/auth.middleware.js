// Middleware de autenticacao via JWT (Bearer Token)
require("dotenv").config();
const jwt = require("jsonwebtoken");

function autenticar(req, res, next) {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(401).json({ mensagem: "Token nao fornecido." });
  }

  const partes = authHeader.split(" ");

  if (partes.length !== 2 || partes[0] !== "Bearer") {
    return res.status(401).json({ mensagem: "Formato de token invalido. Use: Bearer <token>." });
  }

  const token = partes[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = payload;
    next();
  } catch (erro) {
    if (erro.name === "TokenExpiredError") {
      return res.status(401).json({ mensagem: "Token expirado. Faca login novamente." });
    }
    return res.status(401).json({ mensagem: "Token invalido." });
  }
}

module.exports = autenticar;
