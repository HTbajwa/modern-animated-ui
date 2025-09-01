import React, { useRef, useState } from 'react'
import { Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/Agence'
import Projects from './pages/Projects'
import Navbar from './components/Navigation/Navbar'
import FullScreenNav from './components/Navigation/FullScreenNav'

const App = () => {
   const[bgColor,setbgColor]=useState("black")
  return (
    <div className=''>


 <Navbar bgColor={bgColor} />

      <Routes>
        <Route path="/" element={<Home setbgColor={setbgColor} />}></Route>
         <Route path="/agence" element={<Agence setbgColor={setbgColor} />}></Route>
          <Route path="/projects" element={<Projects setbgColor={setbgColor} />}></Route>
      </Routes> 
      
    </div>
  )
}

export default App
