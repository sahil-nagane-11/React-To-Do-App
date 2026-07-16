import styleItem from "./todoItem.module.css";

let ToDoItem = ({ todoTask, todoDate, handleDelete, index }) => {
  return (
    <div className={styleItem["todo-list"]}>
      <p className="user-task">{todoTask}</p>
      <p>{todoDate}</p>
      <button
        type="button"
        className={`${styleItem["todo-btn"]} ${styleItem["delete-btn"]} `}
        onClick={() => {
          handleDelete(index);
        }}
      >
        Delete
      </button>
    </div>
  );
};

export default ToDoItem;
