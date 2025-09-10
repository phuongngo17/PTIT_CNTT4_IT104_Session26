import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Teams from './Teams'
import TeamsIndex from './TeamsIndex'
import Team from './Team'

export default function Bai07() {
    const routers = createBrowserRouter([
        {
            path: "/teams",
            element: <Teams />,
            children: [
                {
                    index: true,
                    element:<TeamsIndex/>
                },
                {
                    path: "/teamId",
                    element:<Team/>
                }
            ]
        }
    ])
  return (
    <div>
      <RouterProvider router={routers}></RouterProvider>
    </div>
  )
}
