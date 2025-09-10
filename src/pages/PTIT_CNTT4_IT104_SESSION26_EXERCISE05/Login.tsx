import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
export default function Login() {
  const navigate = useNavigate();
  useEffect(() => {
    localStorage.setItem("isLogin", "true");
    navigate("/account");
  }, [navigate]);
  return (
    <div>
      trang login
    </div>
  )
}
