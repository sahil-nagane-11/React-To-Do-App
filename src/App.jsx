import styles from "./App.module.css";
import ToDoHead from "./components/ToDoHead";
import ToDoAdd from "./components/ToDoAdd";
import ToDoItem from "./components/ToDoItem";
import { useState } from "react";
import ErrorMessage from "./components/ErrorMsg";
import TodoContext from "./store/todoContext";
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
function App() {
  //useState
  let [todos, setTodos] = useState(todoItems);
  let [newTodo, setnewTodo] = useState({ task: "", date: "" });

  //Get Input from User
  const handleOnChange = (event) => {
    let todoValue = event.target.value;

    if (event.target.type === "text") {
      setnewTodo({ ...newTodo, task: todoValue.trim() });
      return;
    }
    if (event.target.type === "date") {
      setnewTodo({ ...newTodo, date: todoValue.trim() });
      return;
    }
  };

  //Set Input
  const addNewItem = () => {
    if (newTodo.task !== "" && newTodo.date !== "") {
      setTodos([...todos, newTodo]);
      setnewTodo({ task: "", date: "" });
      return;
    }
  };

  //Delete Todo Task
  const deleteItem = (index) => {
    let updatedArr = todos.filter((items, currentIndex) => {
      return currentIndex !== index ? true : false;
    });
    setTodos(updatedArr);
  };

  //Clear All Task
  const clearAll = () => {
    setTodos([]);
  };

  return (
    <>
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
        <div className={styles["todo-container"]}>
          {/* Heading  */}
          <ToDoHead></ToDoHead>
          <div className={styles["main-section"]}>
            {/* Input Section  */}
            <ToDoAdd />
            {/* Display Error  */}
            <ErrorMessage />

            {/* Display Todo? */}
            {todos.map((items, index) => (
              <ToDoItem
                key={index}
                todoTask={items.task}
                todoDate={items.date}
                index={index}
              />
            ))}
          </div>
        </div>
      </TodoContext.Provider>
    </>
  );
}

export default App;
