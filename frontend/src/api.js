// Funcoes que chamam a API do backend (fetch)
const API_URL = "http://localhost:3001/api";

export async function login(usuario, senha) {
  const resposta = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usuario, senha }),
  });
  const dados = await resposta.json();
  if (!resposta.ok) {
    throw new Error(dados.mensagem || "Erro ao fazer login.");
  }
  return dados.token;
}

export async function getTarefas() {
  const resposta = await fetch(`${API_URL}/tarefas`);
  const dados = await resposta.json();
  if (!resposta.ok) {
    throw new Error(dados.mensagem || "Erro ao carregar tarefas.");
  }
  return dados;
}

export async function getUsuarios() {
  const resposta = await fetch(`${API_URL}/usuarios`);
  const dados = await resposta.json();
  if (!resposta.ok) {
    throw new Error(dados.mensagem || "Erro ao carregar usuarios.");
  }
  return dados;
}

export async function criarTarefa(token, tarefa) {
  const resposta = await fetch(`${API_URL}/tarefas`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(tarefa),
  });
  const dados = await resposta.json();
  if (!resposta.ok) {
    throw new Error(dados.mensagem || "Erro ao criar tarefa.");
  }
  return dados;
}

export async function atualizarTarefa(token, id, tarefa) {
  const resposta = await fetch(`${API_URL}/tarefas/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(tarefa),
  });
  const dados = await resposta.json();
  if (!resposta.ok) {
    throw new Error(dados.mensagem || "Erro ao atualizar tarefa.");
  }
  return dados;
}

export async function apagarTarefa(token, id) {
  const resposta = await fetch(`${API_URL}/tarefas/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const dados = await resposta.json();
  if (!resposta.ok) {
    throw new Error(dados.mensagem || "Erro ao apagar tarefa.");
  }
  return dados;
}

export async function criarUsuario(token, usuario) {
  const resposta = await fetch(`${API_URL}/usuarios`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(usuario),
  });
  const dados = await resposta.json();
  if (!resposta.ok) {
    throw new Error(dados.mensagem || "Erro ao adicionar pessoa.");
  }
  return dados;
}
