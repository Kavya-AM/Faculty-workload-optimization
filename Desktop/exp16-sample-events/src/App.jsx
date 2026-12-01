import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial', textAlign: 'center' }}>
      <h1>Exp-16: Simple Events</h1>
      <h3>Count: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Increment +</button>
      <button onClick={() => setCount(count - 1)} style={{ marginLeft: '10px' }}>Decrement -</button>
      <br /><br />
      <input placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} />
      <p>Hello, {name}</p>
      <button onClick={() => alert('Button Clicked!')}>Show Alert</button>
    </div>
  )
}

export default App