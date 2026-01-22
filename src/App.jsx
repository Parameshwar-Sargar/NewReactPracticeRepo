import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar  from './navbar'
import TextAreaComponent from './textArea'
import Task2 from './task2'
import Task3 from './task3'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className= "App">
        <Navbar/>
        <Task3/>
        {/* <Task2/> */}
        {/* <TextAreaComponent/> */}

      </div>
      
    </>
  )
}

export default App
