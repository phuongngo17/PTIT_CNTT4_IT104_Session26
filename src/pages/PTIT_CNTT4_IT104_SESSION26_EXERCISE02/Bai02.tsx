import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Student from './Student'

export default function Bai02() {
    
  return (
    <div>
          <BrowserRouter>
              <Routes>
                  <Route path="/" element={<Student />} />
                  <Route path="/student/:name" element={<Student />} />
              </Routes>
              
          </BrowserRouter>
    </div>
  )
}
