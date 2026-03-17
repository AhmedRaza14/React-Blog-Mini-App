import { useState } from 'react'
import SingleBlog from './singleBlog'
import Blogs from './Blogs'
import { Route, Routes } from 'react-router-dom'
import './App.css'

function App() {
  
  return (
   <>
   <Routes>
      <Route path="/" element={<Blogs />} />
      <Route path="/singleblog" element={<SingleBlog />} />
    </Routes>

   </>
  )
}

export default App
