import { useEffect, useState } from 'react'

export default function Page() {
  const [todos, setTodos] = useState([])
  useEffect(() => {
    fetch('/api/todos')
      .then((r) => r.json())
      .then((data) => setTodos(data))
  }, [])
}
