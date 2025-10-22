"use server";

import pool from "./db";
import { revalidatePath } from "next/cache";

export interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export async function getTodos(): Promise<Todo[]> {
  try {
    const result = await pool.query(
      "SELECT * FROM todos ORDER BY created_at DESC"
    );
    return result.rows;
  } catch (error) {
    console.error("Error fetching todos:", error);
    throw new Error("Failed to fetch todos");
  }
}

export async function createTodo(title: string, description: string = ""): Promise<Todo> {
  try {
    if (!title.trim()) {
      throw new Error("Title is required");
    }

    const result = await pool.query(
      "INSERT INTO todos (title, description) VALUES ($1, $2) RETURNING *",
      [title.trim(), description.trim()]
    );

    revalidatePath("/");
    return result.rows[0];
  } catch (error) {
    console.error("Error creating todo:", error);
    throw new Error("Failed to create todo");
  }
}

export async function updateTodo(
  id: number,
  title: string,
  description: string,
  completed: boolean
): Promise<Todo> {
  try {
    if (!title.trim()) {
      throw new Error("Title is required");
    }

    const result = await pool.query(
      "UPDATE todos SET title = $1, description = $2, completed = $3, updated_at = CURRENT_TIMESTAMP WHERE id = $4 RETURNING *",
      [title.trim(), description.trim(), completed, id]
    );

    if (result.rows.length === 0) {
      throw new Error("Todo not found");
    }

    revalidatePath("/");
    return result.rows[0];
  } catch (error) {
    console.error("Error updating todo:", error);
    throw new Error("Failed to update todo");
  }
}

export async function deleteTodo(id: number): Promise<void> {
  try {
    const result = await pool.query(
      "DELETE FROM todos WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      throw new Error("Todo not found");
    }

    revalidatePath("/");
  } catch (error) {
    console.error("Error deleting todo:", error);
    throw new Error("Failed to delete todo");
  }
}

export async function toggleTodo(id: number, completed: boolean): Promise<Todo> {
  try {
    const result = await pool.query(
      "UPDATE todos SET completed = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *",
      [completed, id]
    );

    if (result.rows.length === 0) {
      throw new Error("Todo not found");
    }

    revalidatePath("/");
    return result.rows[0];
  } catch (error) {
    console.error("Error toggling todo:", error);
    throw new Error("Failed to toggle todo");
  }
}
