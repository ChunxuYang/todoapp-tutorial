"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Check, Edit2, Trash2, X } from "lucide-react";
import { deleteTodo, type Todo, toggleTodo, updateTodo } from "@/lib/actions";

interface TodoItemProps {
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description);
  const [isPending, startTransition] = useTransition();

  const handleToggleComplete = () => {
    startTransition(async () => {
      try {
        await toggleTodo(todo.id, !todo.completed);
      } catch (error) {
        console.error("Error toggling todo:", error);
      }
    });
  };

  const handleSaveEdit = () => {
    if (editTitle.trim()) {
      startTransition(async () => {
        try {
          await updateTodo(
            todo.id,
            editTitle.trim(),
            editDescription.trim(),
            todo.completed,
          );
          setIsEditing(false);
        } catch (error) {
          console.error("Error updating todo:", error);
        }
      });
    }
  };

  const handleCancelEdit = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this todo?")) {
      startTransition(async () => {
        try {
          await deleteTodo(todo.id);
        } catch (error) {
          console.error("Error deleting todo:", error);
        }
      });
    }
  };

  return (
    <Card className={`w-full ${todo.completed ? "opacity-60" : ""}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Checkbox
              checked={todo.completed}
              onCheckedChange={handleToggleComplete}
              disabled={isPending}
            />
            {isEditing
              ? (
                <Input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="flex-1"
                  disabled={isPending}
                />
              )
              : (
                <CardTitle
                  className={`text-lg ${todo.completed ? "line-through" : ""}`}
                >
                  {todo.title}
                </CardTitle>
              )}
          </div>
          <div className="flex items-center space-x-2">
            {isEditing
              ? (
                <>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleSaveEdit}
                    disabled={isPending || !editTitle.trim()}
                  >
                    <Check className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleCancelEdit}
                    disabled={isPending}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </>
              )
              : (
                <>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setIsEditing(true)}
                    disabled={isPending}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleDelete}
                    disabled={isPending}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </>
              )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isEditing
          ? (
            <Textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              placeholder="Description (optional)..."
              disabled={isPending}
            />
          )
          : (
            todo.description && (
              <p
                className={`text-sm text-gray-600 ${
                  todo.completed ? "line-through" : ""
                }`}
              >
                {todo.description}
              </p>
            )
          )}
        <div className="mt-2 text-xs text-gray-500">
          Created: {new Date(todo.created_at).toLocaleDateString()}
          {todo.updated_at !== todo.created_at && (
            <span>
              • Updated: {new Date(todo.updated_at).toLocaleDateString()}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
