import { useState } from "react";
import Button from "./Button";
import { useTodoDispatcher } from "../context/TodoContext.jsx";

function AddTodo() {
  const [value, setValue] = useState("");
  const dispatch = useTodoDispatcher();

  function handleChange(event) {
    setValue(event.target.value);
  }

  function handleClick() {
    if (value.length) {
      dispatch({ type: "ADD_TODO", content: value });
      setValue("");
    }
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && value.length) {
      dispatch({ type: "ADD_TODO", content: value });
      setValue("");
    }
  }

  return (
    <div className="d-flex flex-row justify-content-center align-items-center mb-20 ">
      <input
        type="text"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Ajouter une tâche"
        className="mr-15 flex-fill"
      />
      <Button text="Ajouter" onClick={handleClick} />
    </div>
  );
}

export default AddTodo;
