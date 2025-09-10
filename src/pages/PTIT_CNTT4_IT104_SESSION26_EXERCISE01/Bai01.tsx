import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ProductDetail from './ProductDetail'

export default function Bai01() {
    const routers = createBrowserRouter([
        {
            path: "/product",
            element: <ProductDetail></ProductDetail>
        },
        {
            path: "/product/:productId",
            element: <ProductDetail></ProductDetail>
        }
    ]);

  return (
      <div>
          <RouterProvider router={routers}></RouterProvider >
    </div>
  )
}
