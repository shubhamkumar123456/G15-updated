import React, { useState } from 'react'
import "./App.css"
import Home from './Home'
import About from './About'

const App = () => {
  console.log("i am app component");

  const [value, setvalue] = useState(0);
  console.log(value)

  function handleIncrement(){
      setvalue(value + 1);
  }

  return (
    <div>
        <h1>This is App Component, Count = {value}</h1>  
        <button onClick={handleIncrement}>Increment</button>
        <Home x = {value}/>
        <About/>
    </div>
  )
}

export default App
