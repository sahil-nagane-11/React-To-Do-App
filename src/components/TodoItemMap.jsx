import { useContext } from "react";
import ToDoItem from "./TodoItem";
import TodoContext from "../store/TodoContext";

const TodoItemMap = () => {
  const { todos } = useContext(TodoContext);

  return (
    <>
      {todos.map((items, index) => (
        <ToDoItem
          key={index}
          todoTask={items.task}
          todoDate={items.date}
          index={index}
        />
      ))}
    </>
  );
};

export default TodoItemMap;
