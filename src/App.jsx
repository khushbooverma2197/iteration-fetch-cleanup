import { useState } from 'react'
import './App.css'
import TodosList from './components/TodosList'

function App() {
  const [mounted, setMounted] = useState(true)

  return (
    <div style={{padding: 24}}>
      <h1>Iteration + Fetch + Cleanup — Todos</h1>

      <div style={{marginBottom: 12}}>
        <button onClick={() => setMounted((m) => !m)}>
          {mounted ? 'Unmount Todos' : 'Mount Todos'}
        </button>
      </div>

      {mounted && <TodosList />}
    </div>
  )
}

export default App
