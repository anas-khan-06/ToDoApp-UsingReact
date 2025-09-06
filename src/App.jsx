import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Todo from './components/Todo'
import Space from './components/Space'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <Navbar />
   <Space/>
   <Todo/>
    </>
  )
}

export default App
