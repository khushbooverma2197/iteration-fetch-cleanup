import React, { useEffect, useState } from 'react'
import TodoCard from './TodoCard'

export default function TodosList() {
  const [todos, setTodos] = useState([])

  useEffect(() => {
    let mounted = true

    fetch('https://jsonplaceholder.typicode.com/todos')
      .then((res) => res.json())
      .then((data) => {
        if (!mounted) return
        setTodos(data.slice(0, 15))
      })

    return () => {
      mounted = false
      alert('cleanup worked')
    }
  }, [])

  return (
    <div>
      <h2>Todos (first 15)</h2>
      <div>
        {todos.map((t) => (
          <TodoCard key={t.id} userId={t.userId} title={t.title} completed={t.completed} />
        ))}
      </div>
    </div>
  )
}
