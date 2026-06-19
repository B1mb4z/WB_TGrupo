//login valida as credenciais e devolve um JWT assinado
require("dotenv").config();
const jwt = require("jsonwebtoken");

function login(req, res) {
  const { usuario, senha } = req.body;

  if (!usuario || !senha) {
    return res.status(400).json({ mensagem: "Informe 'usuario' e 'senha'." });
  }

  if (usuario === process.env.ADMIN_USER && senha === process.env.ADMIN_PASSWORD) {
    const token = jwt.sign(
      { usuario, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN}
    );
    return res.json({ token });
  }

  return res.status(401).json({ mensagem: "Usuario ou senha invalidos." });
}

module.exports = { login };
