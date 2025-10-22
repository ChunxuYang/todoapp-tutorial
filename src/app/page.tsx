import { TodoForm } from "@/components/TodoForm";
import { TodoList } from "@/components/TodoList";
import { getTodos } from "@/lib/actions";

export default async function Home() {
  const todos = await getTodos();

  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-black dark:text-zinc-50 mb-2">
            Todo App
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Manage your tasks efficiently with this simple todo application.
          </p>
        </div>

        <div className="space-y-8">
          <TodoForm />
          <div>
            <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-4">
              Your Todos ({todos.length})
            </h2>
            <TodoList todos={todos} />
          </div>
        </div>
      </main>
    </div>
  );
}
