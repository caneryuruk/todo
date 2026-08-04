import type { Todo } from "../todo/Todo.type";

export interface TodoListProps {
  todos: Todo[];
  onDelete: (id: string) => void;
  onEdit: (
    id: string,
    title: string,
    content: string,
    completed: boolean,
    date: Date,
  ) => Promise<boolean>;
  onAdd: () => void;
  editingTodoId: string | null;
  darkMode: boolean;
  onCancel: (id: string) => void;
}
