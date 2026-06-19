// Pagina principal: lista, cria, edita e apaga tarefas
import { useState, useEffect } from "react";
import TarefaForm from "../components/TarefaForm.jsx";
import TarefaList from "../components/TarefaList.jsx";
import {
  getTarefas,
  getUsuarios,
  criarTarefa,
  atualizarTarefa,
  apagarTarefa,
  criarUsuario,
  login,
} from "../api.js";

function TarefasPage() {
  const [tarefas, setTarefas] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [tarefaEditando, setTarefaEditando] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [usuarioLogin, setUsuarioLogin] = useState("");
  const [senhaLogin, setSenhaLogin] = useState("");
  const [mensagem, setMensagem] = useState(null); // { tipo: 'erro' | 'sucesso', texto: '' }

  // Carrega tarefas e usuarios quando a pagina abre
  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    try {
      const [listaTarefas, listaUsuarios] = await Promise.all([getTarefas(), getUsuarios()]);
      setTarefas(listaTarefas);
      setUsuarios(listaUsuarios);
    } catch (erro) {
      setMensagem({ tipo: "erro", texto: erro.message });
    }
  }

  async function handleLogin(evento) {
    evento.preventDefault();
    try {
      const novoToken = await login(usuarioLogin, senhaLogin);
      setToken(novoToken);
      localStorage.setItem("token", novoToken);
      setMensagem({ tipo: "sucesso", texto: "Login efetuado com sucesso." });
    } catch (erro) {
      setMensagem({ tipo: "erro", texto: erro.message });
    }
  }

  function handleLogout() {
    setToken("");
    localStorage.removeItem("token");
  }

  async function handleSalvar(dadosFormulario) {
    try {
      if (tarefaEditando) {
        await atualizarTarefa(token, tarefaEditando.id, dadosFormulario);
        setMensagem({ tipo: "sucesso", texto: "Tarefa atualizada com sucesso." });
      } else {
        await criarTarefa(token, dadosFormulario);
        setMensagem({ tipo: "sucesso", texto: "Tarefa criada com sucesso." });
      }
      setTarefaEditando(null);
      carregarDados();
    } catch (erro) {
      setMensagem({ tipo: "erro", texto: erro.message });
    }
  }

  async function handleApagar(id) {
    try {
      await apagarTarefa(token, id);
      setMensagem({ tipo: "sucesso", texto: "Tarefa apagada com sucesso." });
      carregarDados();
    } catch (erro) {
      setMensagem({ tipo: "erro", texto: erro.message });
    }
  }
  async function handleCriarUsuario(dadosUsuario) {
    const usuarioCriado = await criarUsuario(token, dadosUsuario);
    setUsuarios((atual) => [...atual, usuarioCriado]);
    setMensagem({ tipo: "sucesso", texto: "Pessoa adicionada com sucesso." });
    return usuarioCriado;
  }
  return (
    <div className="container">
      <h1>Gestao de Tarefas de Equipa</h1>
      <p className="subtitulo">Tema 1 - PERN Stack (Express + React + PostgreSQL)</p>

      {mensagem && (
        <div className={`mensagem ${mensagem.tipo === "erro" ? "mensagem-erro" : "mensagem-sucesso"}`}>
          {mensagem.texto}
        </div>
      )}

      <div className="login-box">
        {token ? (
          <p>
            <span className="logado">Autenticado.</span>{" "}
            <button className="btn-secundario" onClick={handleLogout}>
              Sair
            </button>
          </p>
        ) : (
          <form onSubmit={handleLogin}>
            <strong>Login</strong> para criar, editar ou apagar tarefas:
            <br />
            <input
              placeholder="usuario"
              value={usuarioLogin}
              onChange={(e) => setUsuarioLogin(e.target.value)}
            />
            <input
              placeholder="senha"
              type="password"
              value={senhaLogin}
              onChange={(e) => setSenhaLogin(e.target.value)}
            />
            <button type="submit" className="btn-primario">
              Entrar
            </button>
          </form>
        )}
      </div>

      {token && (
        <TarefaForm
          usuarios={usuarios}
          tarefaEditando={tarefaEditando}
          onSalvar={handleSalvar}
          onCancelar={() => setTarefaEditando(null)}
          onAdicionarUsuario={handleCriarUsuario}
        />
      )}

      <h2>Tarefas</h2>
      <TarefaList
        tarefas={tarefas}
        logado={!!token}
        onEditar={setTarefaEditando}
        onApagar={handleApagar}
      />
    </div>
  );
}

export default TarefasPage;
