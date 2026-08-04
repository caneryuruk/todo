import { promises as fs } from "fs";
import path from "path";
import { generateId } from "@/app/utils/generateId";

const filePath = path.join(process.cwd(), "data", "db.json");

async function getDb() {
  const fileData = await fs.readFile(filePath, "utf8");
  return JSON.parse(fileData);
}

export async function getTodos() {
  const db = await getDb();

  return db.todos;
}



export async function createTodo(newTodo: any) {
  const db = await getDb();

  newTodo.id = generateId();

  db.todos.push(newTodo);

  await fs.writeFile(filePath, JSON.stringify(db, null, 2));

  return newTodo;
}

export async function deleteTodo(id: string) {
  const db = await getDb();

  db.todos = db.todos.filter((todo: { id: string }) => todo.id !== id);

  await fs.writeFile(filePath, JSON.stringify(db, null, 2));
}

export async function updateTodo(id: string, updatedTodo: any) {
  const db = await getDb();

  db.todos = db.todos.map((todo: { id: string }) =>
    todo.id === id
      ? {
          ...todo,
          ...updatedTodo,
          id: id,
        }
      : todo,
  );

  await fs.writeFile(filePath, JSON.stringify(db, null, 2));

  return updatedTodo;
}
