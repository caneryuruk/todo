import type { Todo } from "./Todo.type";
import Tag from "../tag/Tag";
import styles from "./Todo.module.scss";
import { useState } from "react";

interface TodoProps extends Todo {
  onDelete: (id: string) => void;
  onEdit: (
    id: string,
    title: string,
    content: string,
    completed: boolean,
    date: Date,
  ) => Promise<boolean>;
  autoEdit?: boolean;
  darkMode: boolean;
  onCancel: (id: string) => void;
}

const Todo = (props: TodoProps) => {
  const {
    id,
    title,
    completed,
    date,
    content,
    tags,
    onDelete,
    onEdit,
    autoEdit,
    onCancel,
    darkMode,
  } = props;
  const [isEditing, setIsEditing] = useState<boolean>(autoEdit ?? false);
  const [editedTitle, setEditedTitle] = useState<string>(title);
  const [editedContent, setEditedContent] = useState<string>(content);
  const [editedCompleted, setEditedCompleted] = useState<boolean>(completed);
  const [editedDate, setEditedDate] = useState<string>(
    date.toISOString().split("T")[0],
  );
  const [editedTime, setEditedTime] = useState<string>(
    date.toTimeString().slice(0, 5),
  );

  return (
    <div className={`${styles.todo} ${darkMode ? styles.dark : ""}`}>
      {isEditing ? (
        <div className={styles.editContainer}>
          <input
            className={styles.editInput}
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
          />
          <textarea
            className={styles.editTextarea}
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
          />
          <label className={styles.completedLabel}>
            <input
              type="checkbox"
              checked={editedCompleted}
              onChange={(e) => setEditedCompleted(e.target.checked)}
            />
            Completed
          </label>
          <input
            className={styles.editDate}
            type="date"
            value={editedDate}
            onChange={(e) => setEditedDate(e.target.value)}
          />
          <input
            className={styles.editDate}
            type="time"
            value={editedTime}
            onChange={(e) => setEditedTime(e.target.value)}
          />
          <button
            className={styles.cancelButton}
            onClick={() => {
              if (autoEdit) {
                onCancel(id);
              } else {
                setEditedTitle(title);
                setEditedContent(content);
                setEditedCompleted(completed);
                setEditedDate(date.toISOString().split("T")[0]);
                setEditedTime(date.toTimeString().slice(0, 5));
                setIsEditing(false);
              }
            }}
          >
            Cancel
          </button>
        </div>
      ) : (
        <div className={styles.todoContent}>
          <label className={styles.checkbox}>
            <input
              type="checkbox"
              checked={completed}
              onChange={() => onEdit(id, title, content, !completed, date)}
            />
            <span className={completed ? styles.completed : ""}>{title}</span>
          </label>
          <div className={styles.tags}>
            {tags.map((tag) => (
              <Tag key={tag.id} {...tag} />
            ))}
          </div>
        </div>
      )}

      <div className={styles.actions}>
        <button className={styles.deleteButton} onClick={() => onDelete(id)}>
          <img
            src="/icons/trash.svg"
            alt="Trash"
            className={`${darkMode ? "hidden" : "block"}`}
          />
          <img
            src="/icons/darkmode_trash.svg"
            alt="Trash"
            className={`${darkMode ? "block" : "hidden"}`}
          />
        </button>
        <button
          className={styles.editButton}
          onClick={async () => {
            if (isEditing) {
              const editedDateTime = new Date(`${editedDate}T${editedTime}`);

              const success = await onEdit(
                id,
                editedTitle,
                editedContent,
                editedCompleted,
                editedDateTime,
              );

              if (success) {
                setIsEditing(false);
              }
            } else {
              setEditedTitle(title);
              setEditedContent(content);
              setEditedCompleted(completed);
              setEditedDate(date.toISOString().split("T")[0]);
              setEditedTime(date.toTimeString().slice(0, 5));
              setIsEditing(true);
            }
          }}
        >
          {isEditing ? (
            <div>
              <img
                src="/icons/pencil.svg"
                alt="Save"
                className={`${darkMode ? "hidden" : "block"}`}
              />
              <img
                src="/icons/darkmode_pencil.svg"
                alt="Save"
                className={`${darkMode ? "block" : "hidden"}`}
              />
            </div>
          ) : (
            <div>
              <img
                src="/icons/pencil.svg"
                alt="Edit"
                className={`${darkMode ? "hidden" : "block"}`}
              />
              <img
                src="/icons/darkmode_pencil.svg"
                alt="Edit"
                className={`${darkMode ? "block" : "hidden"}`}
              />
            </div>
          )}
        </button>
      </div>
    </div>
  );
};

export default Todo;
