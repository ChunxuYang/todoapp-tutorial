# Todo App

A simple TODO application built with Next.js, PostgreSQL, and shadcn/ui.

## Features

- ✅ Create new todos with title and description
- ✅ Mark todos as complete/incomplete
- ✅ Edit existing todos
- ✅ Delete todos
- ✅ Responsive design with dark mode support
- ✅ Real-time updates

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui
- **Database**: PostgreSQL
- **Package Manager**: pnpm

## Setup

1. **Install dependencies**:
   ```bash
   pnpm install
   ```

2. **Set up environment variables**: Create a `.env.local` file in the root
   directory:
   ```env
   DATABASE_URL=your_postgresql_connection_string
   ```

3. **Initialize the database**:
   ```bash
   pnpm run init-db
   ```

4. **Start the development server**:
   ```bash
   pnpm dev
   ```

5. **Open your browser**: Navigate to
   [http://localhost:3000](http://localhost:3000)

## Database Schema

The app uses a simple `todos` table with the following structure:

```sql
CREATE TABLE todos (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoints

- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create a new todo
- `GET /api/todos/[id]` - Get a specific todo
- `PUT /api/todos/[id]` - Update a todo
- `DELETE /api/todos/[id]` - Delete a todo

## Usage

1. **Add a new todo**: Enter a title and optional description, then click "Add
   Todo"
2. **Mark as complete**: Click the checkbox next to any todo
3. **Edit a todo**: Click the edit button, make changes, and click the checkmark
   to save
4. **Delete a todo**: Click the trash button and confirm deletion

Enjoy managing your tasks! 🎉
