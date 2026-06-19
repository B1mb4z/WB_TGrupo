// Middleware de validacao dos dados de uma tarefa
const STATUS_VALIDOS = ["pendente", "em_andamento", "concluida"];

function validarTarefa(req, res, next) {
  const { titulo, status, usuario_id } = req.body;

  // Campos obrigatorios
  if (!titulo || titulo.trim() === "") {
    return res.status(400).json({ mensagem: "O campo 'titulo' e obrigatorio." });
  }

  if (!usuario_id) {
    return res.status(400).json({ mensagem: "O campo 'usuario_id' e obrigatorio." });
  }

  // Regra de negocio: status precisa ser um dos valores permitidos
  if (status && !STATUS_VALIDOS.includes(status)) {
    return res.status(400).json({
      mensagem: `Status invalido. Use um dos seguintes: ${STATUS_VALIDOS.join(", ")}.`,
    });
  }

  next();
}

// Middleware de validacao dos dados de usuario
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validarUsuario(req, res, next) {
  const { nome, email } = req.body;

  if (!nome || nome.trim() === "") {
    return res.status(400).json({ mensagem: "O campo 'nome' e obrigatorio." });
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    return res.status(400).json({ mensagem: "Informe um email valido." });
  }

  next();
}

module.exports = { validarTarefa, STATUS_VALIDOS, validarUsuario };