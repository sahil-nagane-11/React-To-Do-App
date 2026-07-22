import styles from "./App.module.css";
import ToDoHead from "./components/TodoHead";
import ToDoAdd from "./components/TodoAdd";
import TodoItemMap from "./components/TodoItemMap";
import ErrorMessage from "./components/ErrorMessage";
import { TodoProvider } from "./store/TodoContext";

function App() {
  return (
    <>
      <TodoProvider>
        <div className={styles["todo-container"]}>
          <ToDoHead></ToDoHead>
          <div className={styles["main-section"]}>
            <ToDoAdd />
            <ErrorMessage />
            <TodoItemMap />
          </div>
        </div>
      </TodoProvider>
    </>
  );
}

export default App;
