'use client'

import { useEffect, useState } from 'react'

type Todo = {
  id: string
  title: string
  is_complete: boolean
  created_at: string
}

export default function TodosPage() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTodos()
  }, [])

  async function fetchTodos() {
    const res = await fetch('/api/todos')
    const data = await res.json()
    setTodos(data)
    setLoading(false)
  }

  async function addTodo() {
    if (!title.trim()) return

    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    })

    const newTodo = await res.json()

    if (newTodo.error) {
      console.error(newTodo.error)
      return
    }

    setTodos((prev) => [newTodo, ...prev])
    setTitle('')
  }
  async function toggleTodo(id: string, is_complete: boolean) {
    const res = await fetch(`/api/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_complete: !is_complete }),
    })
    const updated = await res.json()
    setTodos(todos.map((t) => (t.id === id ? updated : t)))
  }

  async function deleteTodo(id: string) {
    await fetch(`/api/todos/${id}`, { method: 'DELETE' })
    setTodos(todos.filter((t) => t.id !== id))
  }

  return (
    <main className='max-w-xl mx-auto px-4 py-12'>
      <h1 className='text-4xl font-bold text-gray-900 mb-2'>Todo App</h1>
      <p className='text-gray-500 mb-8'>Stay Organised, get things done.</p>
      <div className='flex gap-2 mb-8'>
        <input
          type='text'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTodo()}
          placeholder='Add a new Todo'
          className='flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400'
        />
        <button
          onClick={addTodo}
          className='bg-blue-500 hover:bg-blue-600 text-white px-4 py-2  rounded-lg text-sm font-medium transition'
        >
          Add
        </button>
      </div>
      {loading ? (
        <p className='text-gray-400 text-sm'>Loading todos...</p>
      ) : todos.length === 0 ? (
        <p className='text-gray-400 text-sm'>No todos yet. Add one above!</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li
              key={todo.id}
              className='flex items-center justify-between bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-sm'
            >
              <div className='flex items-center gap-3'>
                <input
                  type='checkbox'
                  checked={todo.is_complete}
                  onChange={() => toggleTodo(todo.id, todo.is_complete)}
                  className='w-4 h-4 accent-blue-500 cursor-pointer'
                />
                <span
                  className={`text-sm ${
                    todo.is_complete
                      ? 'line-through text-gray-400'
                      : 'text-gray-800'
                  }`}
                >
                  {todo.title}
                </span>
              </div>
              <button
                onClick={() => deleteTodo(todo.id)}
                className='text-red-400 hover:text-red-600 text-xs font-medium transition'
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
      {todos.length > 0 && (
        <p className='text-xs text-gray-400 mt-6'>
          {todos.filter((t) => t.is_complete).length} of {todos.length}{' '}
          completed
        </p>
      )}
    </main>
  )
}
