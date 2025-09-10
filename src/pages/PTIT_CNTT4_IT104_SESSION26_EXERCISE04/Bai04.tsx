import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Username from './Username'

export default function Bai04() {
    const routers = createBrowserRouter([
        {
            path: "/username",
            element:<Username></Username>
        }
    ])
  return (
    <div>
      <RouterProvider router={routers}></RouterProvider>
    </div>
  )
}
