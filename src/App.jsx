import { useState } from 'react'
import Landing from './components/landing/landing.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='landing'>
        < Landing/>
      </div>
    </>
  )
}

export default App
