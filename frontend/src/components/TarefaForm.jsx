// Formulario para criar/editar uma tarefa (usa useState para os campos)
import { useState, useEffect } from "react";

const vazio = { titulo: "", descricao: "", status: "pendente", prazo: "", usuario_id: "" };
const usuarioVazio = { nome: "", email: "" };

function TarefaForm({ usuarios, tarefaEditando, onSalvar, onCancelar, onAdicionarUsuario }) {
    const [form, setForm] = useState(vazio);
    const [mostrarNovoUsuario, setMostrarNovoUsuario] = useState(false);
    const [novoUsuario, setNovoUsuario] = useState(usuarioVazio);
    const [erroUsuario, setErroUsuario] = useState("");

  // Quando o usuario clica em "Editar" numa tarefa, preenche o formulario
  useEffect(() => {
    if (tarefaEditando) {
      setForm({
        titulo: tarefaEditando.titulo || "",
        descricao: tarefaEditando.descricao || "",
        status: tarefaEditando.status || "pendente",
        prazo: tarefaEditando.prazo ? tarefaEditando.prazo.substring(0, 10) : "",
        usuario_id: tarefaEditando.usuario_id || "",
      });
    } else {
      setForm(vazio);
    }
  }, [tarefaEditando]);

  function handleChange(evento) {
    const { name, value } = evento.target;
    setForm((atual) => ({ ...atual, [name]: value }));
  }

  function handleSubmit(evento) {
    evento.preventDefault();
    onSalvar(form);
  }

  function handleNovoUsuarioChange(evento) {
      const { name, value } = evento.target;
      setNovoUsuario((atual) => ({ ...atual, [name]: value }));
  }

  async function handleAdicionarUsuario(evento) {
      evento.preventDefault();
      setErroUsuario("");
      try {
          const usuarioCriado = await onAdicionarUsuario(novoUsuario);
          setForm((atual) => ({ ...atual, usuario_id: usuarioCriado.id }));
          setNovoUsuario(usuarioVazio);
          setMostrarNovoUsuario(false);
      } catch (erro) {
          setErroUsuario(erro.message);
      }
  }

  return (
    <form className="tarefa-form" onSubmit={handleSubmit}>
      <h2>{tarefaEditando ? "Editar tarefa" : "Nova tarefa"}</h2>

      <label>Titulo *</label>
      <input name="titulo" value={form.titulo} onChange={handleChange} required />

      <label>Descricao</label>
      <textarea name="descricao" value={form.descricao} onChange={handleChange} rows="3" />

      <label>Status</label>
      <select name="status" value={form.status} onChange={handleChange}>
        <option value="pendente">Pendente</option>
        <option value="em_andamento">Em andamento</option>
        <option value="concluida">Concluida</option>
      </select>

      <label>Prazo</label>
      <input type="date" name="prazo" value={form.prazo} onChange={handleChange} />

      <label>Responsavel *</label>
      <select name="usuario_id" value={form.usuario_id} onChange={handleChange} required>
        <option value="">Selecione...</option>
        {usuarios.map((usuario) => (
          <option key={usuario.id} value={usuario.id}>
            {usuario.nome}
          </option>
        ))}
      </select>

      <button
          type="button"
          className="btn-link"
          onClick={() => {
              setErroUsuario("");
              setMostrarNovoUsuario((atual) => !atual);
          }}
      >
          {mostrarNovoUsuario ? "Cancelar nova pessoa" : "+ Adicionar nova pessoa"}
      </button>

      {mostrarNovoUsuario && (
            <div className="bloco-usuario">
                {erroUsuario && <p className="mensagem mensagem-erro">{erroUsuario}</p>}

                <label>Nome</label>
                <input
                    name="nome"
                    value={novoUsuario.nome}
                    onChange={handleNovoUsuarioChange}
                    placeholder="Nome da pessoa"
                />

                <label>Email</label>
                <input
                    name="email"
                    type="email"
                    value={novoUsuario.email}
                    onChange={handleNovoUsuarioChange}
                    placeholder="email@exemplo.com"
                />

                <button type="button" className="btn-primario" onClick={handleAdicionarUsuario}>
                    Salvar pessoa
                </button>
            </div>
      )}

      <div className="acoes-form">
        <button type="submit" className="btn-primario">
          Salvar
        </button>
        {tarefaEditando && (
          <button type="button" className="btn-secundario" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default TarefaForm;
