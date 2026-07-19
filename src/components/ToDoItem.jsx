import styleItem from "./todoItem.module.css";
import TodoContext from "../store/todoContext";
import { useContext } from "react";

let ToDoItem = ({ todoTask, todoDate, index }) => {
  const { deleteItem } = useContext(TodoContext);
  return (
    <div className={styleItem["todo-list"]}>
      <p className={styleItem["user-task"]}>{todoTask}</p>
      <p className={styleItem["user-date"]}>{todoDate}</p>
      <button
        type="button"
        className={`${styleItem["todo-btn"]} ${styleItem["delete-btn"]} `}
        onClick={() => {
          deleteItem(index);
        }}
      >
        Delete
      </button>
    </div>
  );
};

export default ToDoItem;
