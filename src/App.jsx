import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar  from './navbar'
import TextAreaComponent from './textArea'
import Task2 from './task2'
import Task3 from './task3'
import Task4 from './task4'
import Counter from './task5'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { CountContext } from './CountContext'
import List from './list'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

<CountContext.Provider value={{count, setCount}} >
<BrowserRouter>

<Navbar />
<Routes>

  <Route path="/list" element={<List />} />
<Route path="Task2" element={<Task2/>}/>
<Route path="Task3" element={<Task3/>} />
<Route path="/Task4" element={<Task4 />} />
<Route path="/Counter" element={<Counter/>} />
</Routes>


</BrowserRouter>


</CountContext.Provider>


      <div className= "App">
        {/* <Navbar/> */}
        {/* <Task4/> */}
      
        {/* <Task3/> */}
        {/* <Task2/> */}
        {/* <TextAreaComponent/> */}

      </div>
      
    </>
  )
}

export default App
