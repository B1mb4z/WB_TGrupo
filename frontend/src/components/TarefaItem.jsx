// Componente que exibe uma unica tarefa (recebe os dados via props)
function TarefaItem({ tarefa, logado, onEditar, onApagar }) {
  return (
    <div className="tarefa-item">
      <div className="tarefa-info">
        <h3>
          {tarefa.titulo}
          <span className={`badge badge-${tarefa.status}`}>{tarefa.status}</span>
        </h3>
        <p>{tarefa.descricao}</p>
        <p className="tarefa-meta">
          Responsavel: {tarefa.usuario_nome || "Sem responsavel"} | Prazo:{" "}
          {tarefa.prazo ? new Date(tarefa.prazo).toLocaleDateString() : "-"}
        </p>
      </div>

      {logado && (
        <div>
          <button className="btn-editar" onClick={() => onEditar(tarefa)}>
            Editar
          </button>
          <button className="btn-apagar" onClick={() => onApagar(tarefa.id)}>
            Apagar
          </button>
        </div>
      )}
    </div>
  );
}

export default TarefaItem;
