import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Students from './Students'

export default function Bai03() {
    const routers = createBrowserRouter([
        {
            path: "/students",
            element:<Students></Students>
        }
    ])
  return (
    <div>
      <RouterProvider router={routers}></RouterProvider>
    </div>
  )
}
