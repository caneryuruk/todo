import Todo from "../todo/Todo";
import { TodoListProps } from "./todoList.type";
import styles from "./todoList.module.scss";
import { useState } from "react";

const TodoList = (props: TodoListProps) => {
  const { todos, onDelete, onEdit, onAdd, editingTodoId, onCancel, darkMode } =
    props;
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;

    return true;
  });

  return (
    <div className={`${styles.todoList} ${darkMode ? styles.dark : ""}`}>
      <div className={styles.header}>
        <h1 className={`${styles.title}`}>My Tasks</h1>
        <div className={styles.addTask}>
          <input type="text" placeholder="Type your task here..." />
          <button className={`${styles.title}`} onClick={onAdd}>
            Add
          </button>
        </div>
        <div className={styles.filters}>
          <div className={styles.filterButtons}>
            <button
              className={filter === "all" ? styles.activeFilter : ""}
              onClick={() => setFilter("all")}
            >
              All
            </button>
            <button
              className={filter === "active" ? styles.activeFilter : ""}
              onClick={() => setFilter("active")}
            >
              Active
            </button>
            <button
              className={filter === "completed" ? styles.activeFilter : ""}
              onClick={() => setFilter("completed")}
            >
              Completed
            </button>
          </div>
          <span>
            {todos.filter((todo) => !todo.completed).length} tasks left
          </span>
        </div>
      </div>
      {filteredTodos.map((todo) => {
        return (
          <Todo
            key={todo.id}
            {...todo}
            onDelete={onDelete}
            onEdit={onEdit}
            autoEdit={todo.id === editingTodoId}
            onCancel={onCancel}
            darkMode={darkMode}
          />
        );
      })}
    </div>
  );
};

export default TodoList;
