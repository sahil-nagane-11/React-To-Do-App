# 📝 React To-Do App

A modern and responsive **To-Do application** built with **React**, **Vite**, **Context API**, and **useReducer**. The application allows users to add tasks with a due date, delete individual tasks, and clear all tasks while managing global state efficiently without prop drilling.

---

## 🚀 Features

- ✅ Add new tasks with a due date
- 🗑️ Delete individual tasks
- 🧹 Clear all tasks
- 📋 Display the total number of tasks
- ⚡ State management using **useReducer**
- 🌍 Global state sharing using **Context API**
- 🚫 Eliminates prop drilling
- 📱 Responsive and clean user interface

---

## 🛠️ Tech Stack

- React
- JavaScript (ES6+)
- Vite
- Context API
- useReducer
- useState
- CSS Modules

---

## 📸 Screenshot

![Todo App](./screenshot/to-do-ss.png)

---

## 📦 Installation

Clone the repository

```bash
git clone https://github.com/sahil-nagane-11/React-To-Do-App.git
```

Navigate to the project directory

```bash
cd React-To-Do-App
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm run dev
```

---

## 📁 Project Structure

```text
src/
│── components/
│   ├── TodoHead.jsx
│   ├── TodoAdd.jsx
│   ├── TodoItem.jsx
│   ├── TodoItemMap.jsx
│   ├── ErrorMessage.jsx
│   ├── todoItem.module.css
│   └── errorMsg.module.css
│
│── store/
│   └── TodoContext.jsx
│
├── App.jsx
├── App.module.css
└── main.jsx
```

---

## ⚙️ State Management

This project demonstrates three core React state management concepts:

- **useState** → Handles form input values.
- **useReducer** → Manages all todo operations (Add, Delete, Clear All).
- **Context API** → Shares state and actions across components without prop drilling.

---

## 📚 What I Learned

- React Functional Components
- JSX
- Props
- Component Composition
- useState Hook
- useReducer Hook
- Context API
- createContext()
- useContext()
- Controlled Components
- State Management
- Event Handling
- Conditional Rendering
- List Rendering using `map()`
- Array methods (`map()`, `filter()`, Spread Operator)
- CSS Modules
- Responsive Design
- Project Structure and Component Separation

---

## 🚀 Future Improvements

- ✏️ Edit existing tasks
- ✅ Mark tasks as completed
- 💾 Save todos using Local Storage
- 🔍 Search tasks
- 📅 Sort tasks by due date
- 🌙 Dark Mode

---

## 🌐 Live Demo

**Netlify:**  
https://sai-react-todo-app.netlify.app

---

## 👨‍💻 Author

**Sahil Nagane**

- GitHub: https://github.com/sahil-nagane-11
- LinkedIn: https://www.linkedin.com/in/sahil-nagane

---

⭐ If you found this project useful, consider giving it a star!
