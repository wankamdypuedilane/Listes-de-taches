import {
  TodoDispatcherContext,
  TodoStateContext,
} from "../context/TodoContext.jsx";
import ThemeContext from "../context/Theme.jsx";
import { useReducer, useEffect } from "react";
import todoReducer from "../reducers/TodoReducer.jsx";

function TodoProvider({ children }) {
  const [state, dispatch] = useReducer(
    todoReducer,
    {
      theme: "primary",
      todoList: [],
    },
    (initialState) => {
      const saved = localStorage.getItem("todo_app_data");
      return saved ? JSON.parse(saved) : initialState;
    }
  );
  useEffect(() => {
    localStorage.setItem("todo_app_data", JSON.stringify(state));
  }, [state]);
  return (
    <TodoStateContext.Provider value={state}>
      <TodoDispatcherContext.Provider value={dispatch}>
        <ThemeContext.Provider value={state.theme}>
          {children}
        </ThemeContext.Provider>
      </TodoDispatcherContext.Provider>
    </TodoStateContext.Provider>
  );
}

export default TodoProvider;
