import styles from "./errorMsg.module.css";
const ErrorMessage = ({ todos, clearAll }) => {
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
