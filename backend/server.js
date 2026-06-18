// Ponto de entrada da aplicacao Express
require("dotenv").config();
const express = require("express");
const cors = require("cors");

const tarefaRoutes = require("./src/routes/tarefa.routes");
const usuarioRoutes = require("./src/routes/usuario.routes");
const authRoutes = require("./src/routes/auth.routes");

const app = express();

app.use(cors());
app.use(express.json());

// Rotas
app.use("/api/tarefas", tarefaRoutes);
app.use("/api/usuarios", usuarioRoutes);
app.use("/api", authRoutes); // POST /api/login

app.get("/", (req, res) => {
  res.json({ mensagem: "API do Sistema de Gestao de Tarefas de Equipa esta no ar." });
});

// Middleware de tratamento de erros centralizado (deve ficar depois de todas as rotas)
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ mensagem: err.message || "Erro interno do servidor." });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor a correr em http://localhost:${PORT}`);
});
