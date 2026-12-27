import React from 'react'
import './RecentTicket.css'
export default function RecentTicket() {
  return (
    <div className='recent-ticket'>
      <table className='ticket-table'>
        <thead>
     <tr>
    <th>Ticket ID</th>
    <th className='tit'>Title</th>
   <th>Category</th>
   <th>Priority</th>
   <th>Status</th>
   <th>Created Date</th>
        </tr>
        </thead>
        <tbody>
            {/*tickets records will come here later*/}
        </tbody>
      </table>
    </div>
  )
}
