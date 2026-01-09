import { useState } from "react";
import Button from "./Button";
import { useTodoDispatcher } from "../context/TodoContext.jsx";

function TodoItem({ todo }) {
  const dispatch = useTodoDispatcher();
  const [showModal, setShowModal] = useState(false); // État pour la pop-up

  const handleDelete = (e) => {
    e.stopPropagation();
    dispatch({ type: "DELETE_TODO", id: todo.id });
    setShowModal(false);
  };

  return (
    <>
      <li
        onClick={() => dispatch({ type: "SELECT_TODO", id: todo.id })}
        className={`d-flex flex-row justify-content-center align-items-center p-10 mb-10 ${
          todo.selected ? "selected" : ""
        }`}
      >
        <span className="flex-fill mr-15">
          {todo.content}
          {todo.done && " ✅"}
        </span>
        <Button
          text="Valider"
          className="mr-15"
          onClick={(e) => {
            e.stopPropagation();
            dispatch({ type: "TOGGLE_TODO", id: todo.id });
          }}
        />
        <Button
          text="Modifier"
          className="mr-15"
          onClick={(e) => {
            e.stopPropagation();
            dispatch({ type: "TOGGLE_TODO_EDIT", id: todo.id });
          }}
        />
        <Button
          text="Supprimer"
          onClick={(e) => {
            e.stopPropagation();
            setShowModal(true);
          }}
        />
      </li>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-card p-20" onClick={(e) => e.stopPropagation()}>
            <h3 className="mb-20">Confirmer la suppression</h3>
            <p className="mb-20">
              Voulez-vous vraiment supprimer la tâche :{" "}
              <strong>"{todo.content}"</strong> ?
            </p>
            <div className="d-flex flex-row justify-content-center">
              <button className="btn btn-primary mr-15" onClick={handleDelete}>
                Oui, supprimer
              </button>
              <button
                className="btn btn-reverse-primary"
                onClick={() => setShowModal(false)}
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default TodoItem;
