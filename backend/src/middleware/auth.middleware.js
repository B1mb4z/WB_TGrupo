// Middleware de autenticacao basica (Bearer Token)
require("dotenv").config();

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

  if (token !== process.env.AUTH_TOKEN) {
    return res.status(401).json({ mensagem: "Token invalido." });
  }

  next();
}

module.exports = autenticar;
