import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')
  const [show, setShow] = useState(true)

  // Event handlers
  const handleIncrement = () => {
    setCount(count + 1)
  }

  const handleDecrement = () => {
    setCount(count - 1)
  }

  const handleNameChange = (event) => {
    setName(event.target.value)
  }

  return (
    <div className="container">
      <h1>Experiment 16: State and Events</h1>
      
      <div className="card">
        <h2>1. State - Counter: {count}</h2>
        <button onClick={handleIncrement}>+</button>
        <button onClick={handleDecrement}>-</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>

      <div className="card">
        <h2>2. Event - Input Handling</h2>
        <input type="text" placeholder="Enter your name" onChange={handleNameChange} />
        <p>Output: Hello {name}!</p>
      </div>

      <div className="card">
        <h2>3. State + Event - Toggle</h2>
        <button onClick={() => setShow(!show)}>
          {show ? 'Hide' : 'Show'}
        </button>
        {show && <p>This text is visible due to state = true</p>}
      </div>
    </div>
  )
}

export default App