import React, { useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom';

export default function PrivateRouter() {
  const [checked, setChecked] = useState(
    localStorage.getItem("isLogin") === "true"
  );
  return (
    checked ?<Outlet/>:<Navigate to="/login"/>
  )
}
