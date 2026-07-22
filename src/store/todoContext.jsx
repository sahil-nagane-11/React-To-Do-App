import { useReducer, createContext, useState } from "react";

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

const todoItems = [
  {
    task: "Learn React Hooks",
    date: "2026-07-17",
  },
  {
    task: "Push code to GitHub",
    date: "2026-07-16",
  },
  {
    task: "Build Calculator App",
    date: "2026-07-18",
  },
  {
    task: "Build Todo App V2",
    date: "2026-07-20",
  },
];

const todoReducer = (currState, action) => {
  if (action.type === "DELETE_ITEM") {
    currState = currState.filter((items, currentIndex) => {
      return currentIndex !== action.payload ? true : false;
    });
    return currState;
  } else if (action.type === "ADD_NEW") {
    if (action.payload.task.trim() !== "" && action.payload.date !== "") {
      return [...currState, action.payload];
    }
    return currState;
  } else if (action.type === "CLEAR_ALL") {
    return [];
  }
  return currState;
};

const TodoProvider = ({ children }) => {
  //useState
  let [newTodo, setnewTodo] = useState({ task: "", date: "" });

  const [todos, dispatch] = useReducer(todoReducer, todoItems);

  //Get Input from User
  const handleOnChange = (event) => {
    let todoValue = event.target.value;

    if (event.target.type === "text") {
      setnewTodo({ ...newTodo, task: todoValue });
      return;
    }
    if (event.target.type === "date") {
      setnewTodo({ ...newTodo, date: todoValue });
      return;
    }
  };

  //Set Input
  const addNewItem = () => {
    let addNew = {
      type: "ADD_NEW",
      payload: newTodo,
    };
    dispatch(addNew);
    setnewTodo({
      task: "",
      date: "",
    });
  };

  //Delete Todo Task

  const deleteItem = (index) => {
    let deleteTodo = {
      type: "DELETE_ITEM",
      payload: index,
    };
    dispatch(deleteTodo);
  };

  //Clear All Task
  const clearAll = () => {
    let clearAllItems = {
      type: "CLEAR_ALL",
    };
    dispatch(clearAllItems);
  };
  return (
    <TodoContext.Provider
      value={{
        todos,
        addNewItem,
        deleteItem,
        handleOnChange,
        clearAll,
        newTodo,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};

export { TodoProvider };
export default TodoContext;
