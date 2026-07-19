import { createContext } from "react";

const TodoContext = createContext({
  todos: [],
  newTodo: {
    task: "",
    date: "",
  },
  addNewItem: () => {},
  deleteItem: () => {},
  handleOnChange: () => {},
  clearAll: () => {},
});

export default TodoContext;
