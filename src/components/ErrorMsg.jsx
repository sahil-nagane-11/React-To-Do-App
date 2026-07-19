import { useContext } from "react";
import styles from "./errorMsg.module.css";
import TodoContext from "../store/todoContext";
const ErrorMessage = () => {
  const { todos, clearAll } = useContext(TodoContext);
  return (
    <div className={styles["error-section"]}>
      <p className={styles["error-msg"]}>
        {todos.length === 0
          ? "No Todo Available"
          : `Total Todo ${todos.length}`}
      </p>
      <button
        className={
          todos.length === 0 ? styles["clear-btn-disable"] : styles["clear-btn"]
        }
        onClick={clearAll}
      >
        ClearAll
      </button>
    </div>
  );
};

export default ErrorMessage;
