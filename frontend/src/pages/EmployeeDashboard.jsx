import React from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../Components/Sidebar'
import './EmployeeDashboard.css'
import Navbar from '../Components/Navbar'
import RecentTicket from '../Components/RecentTicket'
import MyTickets from './MyTickets'
export default function EmployeeDashboard() {
   const navigate=useNavigate();
  return (
    <div className='dashboard'>
      <aside className='sidebar'>
        <Sidebar/>
        </aside>
      <div className='dashboard-content'>
        <Navbar/>
        <nav className='dash-nav'>
          <p>YOUR SUPPORT WORKSPACE</p>
          <h1>Welcome Back, Alex.</h1>
          <p>Request help, track your tickets, and get back to work.</p>
          <button onClick={()=>navigate('/CreateTicket')}><i class="fa-solid fa-plus"></i>Create New Ticket</button>
        </nav>
        <main className='main-content'>
          <div className='total-ti'>
            <h5>
              Total Tickets
            <i className="fa-solid fa-ticket"></i>
            </h5>
            <p>All submitted requests</p>
          </div>
          <div className='open-ti'>
            <h5>Open Tickets
               <i className="fa-solid fa-hourglass-half"></i>
            </h5>
            <p>Awaiting IT response</p>
          </div>
          <div className='in-ti'>
            <h5>In Progress<i className="fa-regular fa-clock"></i></h5>
            <p>Being worked on</p>
          </div>
          <div className='resolved-ti'>
            <h5>Resolved
               <i className="fa-solid fa-circle-check"></i>
            </h5>
            <p>Completed requests</p>
          </div>
        </main>
        <div className='rt'>
        <h3>Recent tickets</h3>
        <p>The latest update on your tickets</p>
        </div>
        <button onClick={()=> navigate('/MyTickets')} className='t-btn'>view all tickets <i class="fa-solid fa-arrow-right-long"></i></button>
        <RecentTicket/>
      </div>
    </div>
  )
}
