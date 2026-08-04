import {
  createTodo,
  getTodos,
  deleteTodo,
  updateTodo,
} from "@/features/todos/todoServices";

export async function GET(req: Request) {
  const todos = await getTodos();

  return Response.json(todos);
}

export async function POST(req: Request) {
  const newTodo = await req.json();

  const todo = await createTodo(newTodo);

  return Response.json({
    message: "Todo created",
    todo,
  });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) {
    return Response.json({ message: "Todo id is required" }, { status: 400 });
  }

  await deleteTodo(id);

  return Response.json({
    message: "Todo deleted",
  });
}

export async function PUT(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) {
    return Response.json({ message: "Todo id is required" }, { status: 400 });
  }

  const updatedData = await req.json();

  const todo = await updateTodo(id, updatedData);

  return Response.json({
    message: "Todo updated",
    todo,
  });
}
