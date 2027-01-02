import React from 'react'
import AdminSidebar from './AdminSidebar'
import AdminNavbar from './AdminNavbar'
import './AdminNavbar.css'
import './AdminDashboard.css'
export default function AdminDashboard() {
  return (
    <div className='Admin-dashboard'>
         <AdminSidebar/>
      <div className='Admin-main'>
        <AdminNavbar/>
        {/*Dashboard-content*/}
         <h2>Admin Dashboard</h2>
     <p>Overview of your IT helpdesk performance and tickets</p>
     <div className='dashboard-data'>
      <div className='admin-open'>
        <h4><i class="fa-solid fa-file-lines"></i>Open</h4>
        <p>from last week</p>
      </div>
      <div className='admin-progress'>
        <h4><i class="fa-solid fa-hourglass-half"></i>In Progress</h4>
         <p>from last week</p>
      </div>
      <div className='admin-resolved'>
        <h4><i class="fa-regular fa-circle-check"></i>Resolved Today</h4>
        <p>from yesterday</p>
      </div>
      <div className='admin-sla'>
        <h4><i class="fa-solid fa-triangle-exclamation"></i>SLA Breached</h4>
         <p>from last week</p>
      </div>
     </div>
      </div>
    </div>
  )
}
