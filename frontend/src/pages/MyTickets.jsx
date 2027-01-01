import React from 'react'
import Sidebar from '../Components/Sidebar'
import Navbar from '../Components/Navbar'
import './MyTickets.css'
import CreateTicket from './CreateTicket'
import { useNavigate } from 'react-router-dom'
export default function MyTickets() {
  const navigate = useNavigate();
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <Sidebar />
      </aside>
      <div className="dashboard-content">
        <Navbar/>
    <main className='ticekt-headings'>
    <p>EMPLOYEE SUPPORT</p>
    <h1>My Support Tickets</h1>
    <h5 className='p1'>Search,filter, and review the requests you've sent to IT.</h5>
    </main>
    <div className='search-bar'>
    <div className="ticket-search1">
    <i className="fa-solid fa-magnifying-glass"></i>
    <input
        type="text"
        placeholder="Search by ticket ID or title"/>
     </div>
      <div className='status1'>
                    <select id="t-status" className="st">
                     <option value="status">Status: All</option>
                    <option value="inprogress">In progress</option>
                    <option value="open">Open</option>
                   <option value="resolved">Resolved</option>
                  </select>
                    </div>
                    <div className='cat1'>
                    <select id="category" className="category" >
                     <option value="">Category : All</option>
                    <option value="hardware">Hardware</option>
                    <option value="software">Software</option>
                   <option value="network">Network</option>
                   <option value="account">Account Access</option>
                  </select>
                    </div>
                     <div className='prio1'>
                    <select id="pro" className="pr">
                     <option value="">Priority :All</option>
                    <option value="high">HIGH</option>
                    <option value="medium">Medium</option>
                   <option value="low">LOW</option>
                  </select>
         </div>
          <button onClick={()=>navigate('/CreateTicket')} className='s-btn'><i class="fa-solid fa-plus"></i>New Ticket</button>
        </div>  
               <table className='myticket-table'>
<thead>
  <tr>
     <th>Ticket ID</th>
            <th className='tt'>Title</th>
            <th>Category</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Created Date</th>
            <th>Last Updated</th>
            <th>Action</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>#HD-1048</td>
            <td>VPN connection issue</td>
            <td>Network</td>
            <td>High</td>
            <td>In Progress</td>
            <td>Dec 24, 2026</td>
            <td>Dec 26, 2026</td>
            <td>
             <a href=''>View details<i class="fa-solid fa-chevron-right"></i></a>
            </td>
  </tr>
</tbody>
        </table>
      </div>
      </div>
  )
}