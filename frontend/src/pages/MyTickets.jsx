import React from 'react'
import Sidebar from '../Components/Sidebar'
import Navbar from '../Components/Navbar'

export default function MyTickets() {
  return (
    <div className="dashboard">

      <aside className="sidebar">
        <Sidebar />
      </aside>

      <div className="dashboard-content">
        <Navbar />
         <main className='ticekt-headings'>
    <p>EMPLOYEE SUPPORT</p>
    <h1>My Support Tickets</h1>
    <p>Search,filter, and review the requests you've sent to IT</p>
    </main>
    <div className='search-bar'>
    <div className="ticket-search">
    <i className="fa-solid fa-magnifying-glass"></i>

    <input
        type="text"
        placeholder="Search by ticket ID or title"
    />
</div>
      <div className='status'>
                    <select id="t-status" className="category">
                     <option value="">Status: All</option>
                    <option value="inprogress">In progress</option>
                    <option value="open">Open</option>
                   <option value="resolved">Resolved</option>
                  </select>
                    </div>
                    <div className='cat'>
                    <select id="category" className="category" >
                     <option value="">Category : All</option>
                    <option value="hardware">Hardware</option>
                    <option value="software">Software</option>
                   <option value="network">Network</option>
                   <option value="account">Account Access</option>
                  </select>
                    </div>
                     <div className='prio'>
                    <select id="pro" className="pr">
                     <option value="">Priority :All</option>
                    <option value="high">HIGH</option>
                    <option value="medium">Medium</option>
                   <option value="low">LOW</option>
                  </select>
         </div>
                    <button><i class="fa-solid fa-plus"></i>New Ticket</button>
        </div>
         <table className='ticket-table'>
        <thead>
     <tr>
    <th>Ticket ID</th>
    <th className='tit'>Title</th>
   <th>Category</th>
   <th>Priority</th>
   <th>Status</th>
   <th>Created Date</th>
   <th>Last Updated</th>
   <th>Action</th>
        </tr>
        </thead>
        <tbody>
            {/*tickets records will come here later*/}
        </tbody>
      </table>
      </div>
    </div>

  )
}