import React from 'react'
import './Navbar.css'
import { useLocation } from 'react-router-dom'
export default function Navbar() {
  const location = useLocation();
const pageNames = {
  "/EmployeeDashboard": "Dashboard",
  "/CreateTicket": "Create Ticket",
  "/MyTickets": "My Tickets"
};
const currentPage = pageNames[location.pathname];
  return (
    <nav className='navbar'>
      <section className='nav-left'>
       <div className="breadcrumb">
  <span>Employee Portal</span>
  <i className="fa-solid fa-chevron-right"></i>
  <strong>{currentPage}</strong>
</div>
      </section>
      <section className='nav-right'>
        <i className="fa-regular fa-circle-user user-icon"></i>
      <p>Employee</p>
      </section>
    </nav>
  )
}
