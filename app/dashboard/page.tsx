"use client";

import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "@/lib/api";
import { useRouter } from "next/navigation";

type Todo = {
  id: number;
  title: string;
};

export default function Dashboard() {
  const { token, logout } = useAuth();
  const router = useRouter();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (!token) {
      router.push("/auth/login");
      return;
    }
    loadTodos();
  }, [token]);

  const loadTodos = async () => {
    const data = await apiRequest("/todos", "GET", null, token!);
    setTodos(data);
  };

  const addTodo = async () => {
    if (!title) return;
    await apiRequest("/todos", "POST", { title }, token!);
    setTitle("");
    loadTodos();
  };

  const deleteTodo = async (id: number) => {
    await apiRequest(`/todos/${id}`, "DELETE", null, token!);
    loadTodos();
  };

  if (!token) return null;

  return (
    <div className="dashboard">
      <header>
        <h1>Dashboard 🧠</h1>
        <button onClick={logout}>Logout</button>
      </header>

      <div className="todo-box">
        <input
          placeholder="New todo..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul className="todo-list">
        {todos.map((t) => (
          <li key={t.id}>
            {t.title}
            <button onClick={() => deleteTodo(t.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
