import { TodoItem } from "./TodoItem";
import { type Todo } from "@/lib/actions";

interface TodoListProps {
  todos: Todo[];
}

export function TodoList({ todos }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No todos yet. Add one above to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)}
    </div>
  );
}
