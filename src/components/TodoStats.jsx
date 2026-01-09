import { useTodos } from "../context/TodoContext.jsx";

function TodoStats() {
  const state = useTodos();
  const total = state.todoList.length;
  const completed = state.todoList.filter((t) => t.done).length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  if (total === 0) return null;

  return (
    <div className="todo-stats p-20 mb-20">
      <div className="d-flex flex-row mb-10 flex-justify-between align-items-center">
        <span className="d-flex flex-row align-items-center">
          Progression :{" "}
          <strong className="ml-5">
            {completed} / {total}
          </strong>
        </span>
        <span className="fw-bold">{percentage}%</span>
      </div>

      <div className="progress-bar-container">
        <div
          className="progress-bar-fill"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}

export default TodoStats;
