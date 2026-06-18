//login simples que devolve o token fixo usado nas rotas privadas
require("dotenv").config();

function login(req, res) {
  const { usuario, senha } = req.body;


  if (usuario === "admin" && senha === "admin123") {
    return res.json({ token: process.env.AUTH_TOKEN });
  }

  return res.status(401).json({ mensagem: "Usuario ou senha invalidos." });
}

module.exports = { login };
