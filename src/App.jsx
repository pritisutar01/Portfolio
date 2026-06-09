import React from 'react'
import Index from './Pages/Index'
import Education from './Pages/Education';
import About from './Pages/About'
import Experience from './Pages/Experience'
import Courses from './Pages/Courses'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
function App() {
  return (
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<Index/>}></Route>
    <Route path="/about" element={<About/>}></Route>
    <Route path="/education" element={<Education/>}></Route>
    <Route path="/experience" element={<Courses/>}></Route>
    <Route path="/courses" element={<Experience/>}></Route>
  </Routes>
  </BrowserRouter>
  )
}

export default App