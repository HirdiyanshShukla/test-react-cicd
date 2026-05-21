import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <h1>🚀 My React App</h1>
      <p>React is working! Edit <code>src/App.jsx</code> to get started.</p>

      <div className="card">
        <button onClick={() => setCount(count + 1)}>
          Clicked {count} times
        </button>
      </div>
    </div>
  )
}

export default App
