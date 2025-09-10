import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './Login'
import Account from '../PTIT_CNTT4_IT104_SESSION26_EXERCISE05/Account'

export default function Bai06() {
    const routers = createBrowserRouter([
        {
            path: "/login",
            element:<Login></Login>
        },
        {
            path: "/account",
            element:<Account></Account>
        }
    ])
  return (
    <div>
      <RouterProvider router={routers}></RouterProvider>
    </div>
  )
}
