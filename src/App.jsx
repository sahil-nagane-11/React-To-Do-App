import styles from "./App.module.css";
import ToDoHead from "./components/ToDoHead";
import ToDoAdd from "./components/ToDoAdd";
import ToDoItem from "./components/ToDoItem";
import { useState } from "react";
import ErrorMessage from "./components/ErrorMsg";

function App() {
  const todoItems = [
    {
      task: "BuyMilk",
      date: "2026-07-07",
    },
    {
      task: "Go to College",
      date: "2026-07-07",
    },
    {
      task: "Learn React",
      date: "2026-07-08",
    },
  ];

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
    if (event.target.type == "date") {
      setnewTodo({ ...newTodo, date: todoValue.trim() });
      return;
    }
  };

  //Set Input
  const handleOnAdd = () => {
    if (newTodo.task !== "" && newTodo.date !== "") {
      setTodos([...todos, newTodo]);
      setnewTodo({ task: "", date: "" });
      return;
    }
  };

  //Delete Todo Task
  const handleDelete = (index) => {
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
      <div className={styles["todo-container"]}>
        {/* Heading  */}
        <ToDoHead></ToDoHead>
        <div className={styles["main-section"]}>
          {/* Input Section  */}
          <ToDoAdd
            handleOnChange={handleOnChange}
            handleOnAdd={handleOnAdd}
            newTodo={newTodo}
          />
          {/* Display Error  */}
          <ErrorMessage todos={todos} clearAll={clearAll} />

          {/* Display Todo? */}
          {todos.map((items, index) => (
            <ToDoItem
              key={index}
              todoTask={items.task}
              todoDate={items.date}
              index={index}
              handleDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
