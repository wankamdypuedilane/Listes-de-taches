import { useState } from "react";
import TodoItem from "./TodoItem";
import EditTodo from "./EditTodo";
import { useTodos } from "../context/TodoContext.jsx";
import TodoStats from "./TodoStats";

function TodoList() {
  const state = useTodos();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("dateDesc");

  const filteredTodos = state.todoList.filter((todo) => {
    const matchesStatus =
      filter === "active" ? !todo.done : filter === "done" ? todo.done : true;
    const matchesSearch = todo.content
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const sortedTodos = [...filteredTodos].sort((a, b) => {
    if (sortBy === "alpha") return a.content.localeCompare(b.content);
    if (sortBy === "dateDesc") return b.createdAt - a.createdAt;
    if (sortBy === "dateAsc") return a.createdAt - b.createdAt;
    return 0;
  });

  return (
    <div className="flex-fill d-flex flex-column">
      <div className="list-toolbar d-flex flex-row mb-20">
        <input
          type="text"
          placeholder="Rechercher une tâche..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input flex-fill"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-select"
        >
          <option value="dateDesc">Plus récents</option>
          <option value="dateAsc">Plus anciens</option>
          <option value="alpha">Ordre alphabétique</option>
        </select>
      </div>

      <div className="filters d-flex flex-justify-center mb-20">
        <button
          className={`btn btn-secondary ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          Toutes
        </button>
        <button
          className={`btn btn-secondary ${filter === "active" ? "active" : ""}`}
          onClick={() => setFilter("active")}
        >
          En cours
        </button>
        <button
          className={`btn btn-secondary ${filter === "done" ? "active" : ""}`}
          onClick={() => setFilter("done")}
        >
          Terminées
        </button>
      </div>

      <div className="mb-20">
        <TodoStats />
      </div>
      {filteredTodos.length ? (
        <ul>
          {sortedTodos.map((todo) =>
            todo.edit ? (
              <EditTodo key={todo.id} todo={todo} />
            ) : (
              <TodoItem key={todo.id} todo={todo} />
            )
          )}
        </ul>
      ) : (
        <p className="text-center">Aucun résultat trouvé</p>
      )}
    </div>
  );
}

export default TodoList;
