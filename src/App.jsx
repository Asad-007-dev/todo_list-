import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import { FaEdit } from "react-icons/fa";
import { TiDelete } from "react-icons/ti";
import { v4 as uuidv4 } from "uuid";
import { createBrowserRouter, RouterProvider, Route, Link } from "react-router-dom";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => {
    localStorage.setItem("user", JSON.stringify({ email, password }));
    alert("Signup successful! Please login.");
    window.location.href = "/login";
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-violet-100">
      <h2 className="text-2xl font-bold mb-4">Signup</h2>
      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="p-2 border mb-2 rounded w-64"
      />
      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="p-2 border mb-2 rounded w-64"
      />
      <button
        onClick={handleSignup}
        className="bg-violet-800 text-white px-4 py-2 rounded"
      >
        Signup
      </button>
      <p className="mt-2">
        Already have an account? <Link to="/login" className="text-violet-700">Login</Link>
      </p>
    </div>
  );
};


const Login = ({ setIsLoggedIn }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.email === email && user.password === password) {
      setIsLoggedIn(true);
      localStorage.setItem("loggedIn", "true");
      window.location.href = "/todos";
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-violet-100">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="p-2 border mb-2 rounded w-64"
      />
      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="p-2 border mb-2 rounded w-64"
      />
      <button
        onClick={handleLogin}
        className="bg-violet-800 text-white px-4 py-2 rounded"
      >
        Login
      </button>
      <p className="mt-2">
        Don’t have an account? <Link to="/signup" className="text-violet-700">Signup</Link>
      </p>
    </div>
  );
};


const TodoApp = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setshowFinished] = useState(true);

  useEffect(() => {
    let todoString = localStorage.getItem("todos");
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"));
      setTodos(todos);
    }
  }, []);

  const savetoLS = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
  };

  const toggleFinished = () => {
    setshowFinished(!showFinished);
  };

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
    setTodo("");
    savetoLS();
  };

  const handleEdit = (e, id) => {
    let t = todos.filter((i) => i.id === id);
    setTodo(t[0].todo);
    let newTodos = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newTodos);
    savetoLS();
  };

  const handleDelete = (e, id) => {
    let newTodos = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newTodos);
    savetoLS();
  };

  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex((item) => {
      return item.id === id;
    });
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
    savetoLS();
  };

  return (
    <>
      <Navbar />
      <div className="md:container md:mx-auto my-4 rounded-xl p-3 min-h-[80vh] md:w-1/2 bg-violet-100">
        <h1 className="font-bold text-center text-xl">
          TodoTask - Manage your todos at one place
        </h1>
        <div className="addtodo flex flex-col gap-4 my-5">
          <h2 className="text-xl font-bold">Add a Todo </h2>
          <input
            type="text"
            onChange={handleChange}
            value={todo}
            className="w-full rounded-full px-3 py-1"
          />
          <button
            onClick={handleAdd}
            disabled={todo.length <= 3}
            className="bg-violet-800 hover:font-bold disabled:bg-violet-500 hover:bg-violet-950 p-2 py-1 text-sm font-semibold text-white rounded-md"
          >
            Add
          </button>
        </div>
        <input
          onChange={toggleFinished}
          type="checkbox"
          checked={showFinished}
          className="my-4"
        />{" "}
        Show finished
        <h2 className="text-xl font-bold">Your Todos</h2>

        <div className="todos">
          {todos.length === 0 && <div className="m-5">No todos to display </div>}
          {todos.map((item) => {
            return (
              (showFinished || !item.isCompleted) && (
                <div
                  key={item.id}
                  className="todo flex md:w-1/2 my-3 justify-between"
                >
                  <div className="flex gap-4">
                    <input
                      onChange={handleCheckbox}
                      name={item.id}
                      type="checkbox"
                      checked={item.isCompleted}
                    />
                    <div className={item.isCompleted ? "line-through" : ""}>
                      {item.todo}
                    </div>
                  </div>

                  <div className="buttons flex h-full">
                    <button
                      onClick={(e) => handleEdit(e, item.id)}
                      className="bg-violet-800 hover:font-bold hover:bg-violet-950 p-2 py-1 text-sm font-semibold text-white rounded-md mx-1"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={(e) => {
                        handleDelete(e, item.id);
                      }}
                      className="bg-violet-800 hover:font-bold hover:bg-violet-950 p-2 py-1 text-sm font-semibold text-white rounded-md mx-1"
                    >
                      <TiDelete />
                    </button>
                  </div>
                </div>
              )
            );
          })}
        </div>
      </div>
    </>
  );
};


import { BrowserRouter, Routes, Route as R } from "react-router-dom";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("loggedIn") === "true"
  );

  return (
    <BrowserRouter>
      <Routes>
        <R path="/" element={<Signup />} />
        <R path="/signup" element={<Signup />} />
        <R path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
        <R
          path="/todos"
          element={isLoggedIn ? <TodoApp /> : <Login setIsLoggedIn={setIsLoggedIn} />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
