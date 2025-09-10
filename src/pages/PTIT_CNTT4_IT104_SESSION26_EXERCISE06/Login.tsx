import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
    const navigate = useNavigate();
    const [user] = useState({
        email: "admin@gmail.com",
        password: "123456789",
        role: "Admin"
    });
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");
    const [error, setError] = useState("");
    const handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (email === user.email && password === user.password && role === user.role) {
            setError("");
            navigate("/account");
        } else {
            setError("sai email hoặc mật khẩu");
        }
    }
  return (
    <div>
          <h2>Đăng nhập</h2>
          <form action="" onSubmit={handleSubmit} style={{ display: "inline-block", textAlign: "left" }}>
              <div style={{marginBottom:"10px"}}>
                  <input type="email" placeholder='nhập email' value={email} onChange={(e)=>setEmail(e.target.value)} style={{width:"200px",padding:"5px"}} required/>
              </div>
              <div style={{marginBottom:"10px"}}>
                  <select value={role} onChange={(e) => setRole(e.target.value)} style={{ width: "210px", padding: "5px" }} required>
                      <option value="">--Chọn quyền--</option>
                      <option value="Admin">Admin</option>
                      <option value="User">User</option>
                  </select>
              </div>
              <button type='submit' style={{ width: "210px", padding: "5px" }}>Đăng nhập</button>
              
          </form>
          {error && <p style={{color:"red",marginTop:"10px"}}>{error}</p>}
    </div>
  )
}
