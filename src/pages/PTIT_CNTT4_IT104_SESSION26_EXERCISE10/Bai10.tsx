import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ListProduct from './ListProduct'
import ProductDeatil from './ProductDeatil'

export default function Bai10() {
    const routers = createBrowserRouter([
        {
            path: "/list-product",
            element:<ListProduct/>
        },
        {
            path: "/product/:id",
            element:<ProductDeatil/>
        }
    ])
  return (
    <div>
      <RouterProvider router={routers}></RouterProvider>
    </div>
  )
}
