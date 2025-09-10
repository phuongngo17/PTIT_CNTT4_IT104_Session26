import React from 'react'

export default function Account() {
  return (
    <div>
      <h2>đây là trang account</h2>
      <button onClick={() => { localStorage.removeItem("isLogin"); window.location.href="/login"}}></button>
    </div>
  )
}
