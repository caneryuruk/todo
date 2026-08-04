"use client";
import TodoList from "./components/todoList/todoList";
import type { Todo } from "./components/todo/Todo.type";
import { useEffect, useState } from "react";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [darkMode, setDarkMode] = useState<boolean | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const req = await fetch("/api/todos");
      const data = await req.json();
      const todos = data.map((todo: Omit<Todo, "date"> & { date: string }) => ({
        ...todo,
        date: new Date(todo.date),
      }));
      setTodos(todos);
    };
    fetchData();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode === true);
  }, [darkMode]);

  useEffect(() => {
    const savedDarkMode = localStorage.getItem("darkMode");

    setDarkMode(savedDarkMode === "true");
  }, []);

  useEffect(() => {
    if (darkMode !== null) {
      localStorage.setItem("darkMode", String(darkMode));
    }
  }, [darkMode]);

  const [editingTodoId, setEditingTodoId] = useState<string | null>(null);

  const handleAdd = async () => {
    const newTodo = {
      title: "",
      content: "",
      completed: false,
      date: new Date(),
      tags: [] as Todo["tags"],
    };

    const response = await fetch("/api/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newTodo),
    });

    const data = await response.json();

    const todo: Todo = {
      ...data.todo,
      date: new Date(data.todo.date),
    };

    setTodos((prevTodos) => [todo, ...prevTodos]);
    setEditingTodoId(todo.id);
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/todos?id=${id}`, {
      method: "DELETE",
    });
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const handleCancel = (id: string) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
    setEditingTodoId(null);
  };

  const handleEdit = async (
    id: string,
    title: string,
    content: string,
    completed: boolean,
    date: Date,
  ): Promise<boolean> => {
    if (title.trim() === "") {
      alert("Title cannot be empty.");
      return false;
    }
    if (content.trim() === "") {
      alert("Content cannot be empty.");
      return false;
    }

    const response = await fetch(`/api/todos?id=${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        content,
        completed,
        date,
      }),
    });

    if (!response.ok) {
      alert("Todo could not be updated.");
      return false;
    }

    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              title: title,
              content: content,
              completed: completed,
              date: date,
            }
          : todo,
      ),
    );

    setEditingTodoId(null);
    return true;
  };

  if (darkMode === null) {
    return null;
  }

  return (
    <main
      className={`flex min-h-screen ${darkMode ? "bg-[#101828]" : "bg-[#F3F4F6]"}`}
    >
      <div className="flex min-h-screen w-full">
        <aside
          className={`w-18 border-r ${
            darkMode
              ? "bg-[#1f2b3d] border-[#344154]"
              : "bg-white border-gray-200"
          }`}
        >
          <div className="flex flex-col items-center justify-center gap-8 pt-6">
            <img
              src="/icons/menu.svg"
              alt="menulm"
              className={`${darkMode ? "hidden" : "block"} w-10 h-10`}
            />
            <img
              src="/icons/darkmode_menu.svg"
              alt="menudm"
              className={`${darkMode ? "block" : "hidden"} w-10 h-10`}
            />

            <img
              src="/icons/menu_tasks.svg"
              alt="Tasks"
              className="w-26 h-14.5"
            />
            <img
              src="/icons/menu_settings.svg"
              alt="Settings"
              className={`${darkMode ? "hidden" : "block"} w-10 h-10`}
            />
            <img
              src="/icons/darkmode_settings.svg"
              alt="Settings"
              className={`${darkMode ? "block" : "hidden"} w-10 h-10`}
            />
          </div>
        </aside>

        <section className="flex-1 flex justify-center">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="absolute top-6 right-8"
          >
            <img
              src="/icons/moon.svg"
              alt="Moon"
              className={`${darkMode ? "hidden" : "block"} w-8 h-8`}
            />
            <img
              src="/icons/sun.svg"
              alt="Sun"
              className={`${darkMode ? "block" : "hidden"} w-8 h-8`}
            />
          </button>

          <TodoList
            todos={todos}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onAdd={handleAdd}
            editingTodoId={editingTodoId}
            onCancel={handleCancel}
            darkMode={darkMode}
          />
        </section>
      </div>
    </main>
  );
}
