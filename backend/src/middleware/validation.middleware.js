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

module.exports = { validarTarefa, STATUS_VALIDOS };
