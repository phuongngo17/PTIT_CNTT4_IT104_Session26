import React, { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './Login'
import PrivateRouter from './PrivateRouter '
import Account from './Account'

export default function Bai05() {
  const routers = createBrowserRouter([
    {
      path: "/login",
      element: <Login></Login>
    },
    {
      path: "/",
      element: <PrivateRouter></PrivateRouter>,
      children: [

        {
          path: "account",
          element: <Account></Account>
        }
      ]
    },
  ])
  return (
    <div>
      <RouterProvider router={routers}></RouterProvider>
    </div>
  )
}
