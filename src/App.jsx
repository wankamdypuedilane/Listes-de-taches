import TodoProvider from "./components/TodoProvider";
import { TodoFeature } from "./components/TodoFeature.jsx";

function App() {
  return (
    <TodoProvider>
      <TodoFeature />
    </TodoProvider>
  );
}

export default App;
