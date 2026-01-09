import AddTodo from "./AddTodo";
import TodoList from "./TodoList";
import { useTodoDispatcher, useTodos } from "../context/TodoContext.jsx";
import { useEffect } from "react";

export function TodoFeature() {
  const dispatch = useTodoDispatcher();
  const state = useTodos();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", state.mode);
  }, [state.mode]);

  return (
    <div className="d-flex flex-row justify-content-center align-items-center p-20">
      <div className="card container p-20">
        <h1 className="mb-20 d-flex flex-row align-items-center">
          <span className="flex-fill">Listes de tâches</span>

          <select
            value={state.theme}
            onChange={(e) =>
              dispatch({ type: "SET_THEME", theme: e.target.value })
            }
            className="mr-15"
          >
            <option value="primary">Orange</option>
            <option value="secondary">Bleu</option>
          </select>

          <select
            value={state.mode}
            onChange={(e) =>
              dispatch({ type: "SET_MODE", mode: e.target.value })
            }
          >
            <option value="light">☀️ Clair</option>
            <option value="dark">🌘 Sombre</option>
          </select>
        </h1>

        <AddTodo />
        <TodoList />
      </div>
    </div>
  );
}
