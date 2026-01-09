function todoReducer(state, action) {
  switch (action.type) {
    case "ADD_TODO": {
      return {
        ...state,
        todoList: [
          ...state.todoList,
          {
            id: crypto.randomUUID(),
            content: action.content,
            done: false,
            edit: false,
            selected: false,
            createdAt: Date.now(),
          },
        ],
      };
    }
    case "DELETE_TODO": {
      return {
        ...state,
        todoList: state.todoList.filter((todo) => todo.id !== action.id),
      };
    }
    case "TOGGLE_TODO": {
      return {
        ...state,
        todoList: state.todoList.map((todo) =>
          todo.id !== action.id ? todo : { ...todo, done: !todo.done }
        ),
      };
    }
    case "TOGGLE_TODO_EDIT": {
      return {
        ...state,
        todoList: state.todoList.map((todo) =>
          todo.id !== action.id ? todo : { ...todo, edit: !todo.edit }
        ),
      };
    }
    case "EDIT_TODO": {
      return {
        ...state,
        todoList: state.todoList.map((todo) =>
          todo.id !== action.id
            ? todo
            : { ...todo, content: action.content, edit: false }
        ),
      };
    }
    case "SELECT_TODO": {
      return {
        ...state,
        todoList: state.todoList.map((todo) =>
          todo.id !== action.id
            ? { ...todo, selected: false }
            : { ...todo, selected: true }
        ),
      };
    }
    case "SET_THEME": {
      return {
        ...state,
        theme: action.theme,
      };
    }
    case "SET_MODE": {
      return {
        ...state,
        mode: action.mode,
      };
    }
    default: {
      throw new Error("Action non reconnue");
    }
  }
}

export default todoReducer;
