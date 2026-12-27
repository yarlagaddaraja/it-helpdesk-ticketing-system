import React from 'react'
import './Sidebar.css'
import { NavLink } from 'react-router-dom';
export default function Sidebar() {
  return (
      <aside className='side-bar'>
        <i className="fa-solid fa-headset"></i>
        <h2 className='h-1'>IT Help Desk</h2>
        <p>EMPLOYEE WORKSPACE</p>
        <nav className='nav-bar'>
            <NavLink to="/EmployeeDashboard"><i class="fa-solid fa-border-all"></i>Dashboard</NavLink>
           <div>
            <NavLink to="/CreateTicket"><i class="fa-solid fa-plus"></i>Create Ticket</NavLink>
           </div>
            <NavLink to="/MyTickets"><i class="fa-solid fa-ticket"></i>My Tickets</NavLink>
        </nav>
        <footer className='footer-section'>
        <a href='/login' className='log'><i class="fa-solid fa-right-from-bracket"></i>Logout</a>
        <i class="fa-solid fa-shield-halved ic"></i>
        <h5>Northstar</h5>
        <p>Internal support</p>
        </footer>
      </aside>
  )
}
