import React from 'react'
import './AdminNavbar.css'
export default function AdminNavbar() {
  return (
      <nav className='Admin-navbar'>
        <div className="Admin-search">
    <i className="fa-solid fa-magnifying-glass"></i>
    <input
        type="text"
        placeholder="Search tickets, users..."
    />
</div>
   <div className='admin-profile'>
    <i class="fa-regular fa-bell"></i>
    <i class="fa-solid fa-user-tie"></i>
    <h5>Admin</h5>
    <p1>ITAdminstration</p1>
    <i className="fa-solid fa-gear a2"></i>
   </div>
      </nav>
  )
}
