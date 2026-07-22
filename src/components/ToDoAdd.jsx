import styleItem from "./todoItem.module.css";
import TodoContext from "../store/TodoContext";
import { useContext } from "react";

const ToDoAdd = () => {
  const { addNewItem, handleOnChange, newTodo } = useContext(TodoContext);
  return (
    <div className={styleItem["todo-list"]}>
      <div className="input-todo">
        <input
          type="text"
          maxLength={30}
          value={newTodo.task}
          placeholder="Enter Todo here"
          className={`${styleItem["task-input"]} ${styleItem["todo-input"]}`}
          onChange={handleOnChange}
        />
      </div>
      <div className="input-date">
        <input
          type="date"
          value={newTodo.date}
          className={`${styleItem["date-input"]} ${styleItem["todo-input"]}`}
          onChange={handleOnChange}
        />
      </div>
      <div className="add">
        <button
          type="button"
          className={`${styleItem["todo-btn"]} ${styleItem["add-btn"]} `}
          onClick={() => {
            addNewItem();
          }}
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default ToDoAdd;
