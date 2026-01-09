import { useState } from "react";
import Button from "./Button";
import { useTodoDispatcher } from "../context/TodoContext.jsx";

function EditTodo({ todo }) {
  const [value, setValue] = useState(todo.content);
  const dispatch = useTodoDispatcher();

  function handleChange(event) {
    setValue(event.target.value);
  }

  function handleClick() {
    if (value.length) {
      dispatch({ type: "EDIT_TODO", id: todo.id, content: value });
      setValue("");
    }
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && value.length) {
      dispatch({ type: "EDIT_TODO", id: todo.id, content: value });
      setValue("");
    }
  }

  return (
    <div className="d-flex flex-row justify-content-center align-items-center mb-10 ">
      <input
        type="text"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Ajouter une tâche"
        className="mr-15 flex-fill"
      />
      <Button
        text="Annuler"
        className="mr-15"
        onClick={() => dispatch({ type: "TOGGLE_TODO_EDIT", id: todo.id })}
      />
      <Button text="Enregistrer" onClick={handleClick} />
    </div>
  );
}
export default EditTodo;
