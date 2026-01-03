import { Routes, Route } from "react-router-dom";
import { useState } from 'react'
import Home from './pages/Home.jsx'
import Response from './pages/Response.jsx'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Response" element={<Response />} />
      </Routes>
    </>
  )
}

export default App
