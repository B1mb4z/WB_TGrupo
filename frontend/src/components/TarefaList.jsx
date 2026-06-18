// Componente que recebe a lista de tarefas via props e a exibe
import TarefaItem from "./TarefaItem.jsx";

function TarefaList({ tarefas, logado, onEditar, onApagar }) {
  if (tarefas.length === 0) {
    return <p>Nenhuma tarefa cadastrada ainda.</p>;
  }

  return (
    <div>
      {tarefas.map((tarefa) => (
        <TarefaItem
          key={tarefa.id}
          tarefa={tarefa}
          logado={logado}
          onEditar={onEditar}
          onApagar={onApagar}
        />
      ))}
    </div>
  );
}

export default TarefaList;
