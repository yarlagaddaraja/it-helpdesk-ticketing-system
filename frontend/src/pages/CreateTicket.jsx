import React from 'react'
import Sidebar from '../Components/Sidebar'
import Navbar from '../Components/Navbar'
export default function CreateTicket() {
  return (
   <div className="dashboard">

    <aside className="sidebar">
        <Sidebar />
    </aside>

    <div className="dashboard-content">

        <Navbar />

        <main className="create-ticket-content">
            {/* Your Create Ticket form goes here */}
            <div>
             <p>EMPLOYE SUPPORT</p>
            <h1>Create Support Ticket</h1>
            <p>Tell us what's wrong and the IT team will help you get it sorted.</p>
            </div>
            <div>
                <form>
                    <h6>Ticket information</h6>
                    <p>Fields marked with an asterisk(*) are required.</p>
                    <br></br>
                    <label htmlFor='tc-title'>Ticket Title *</label>
                    <input id='tc-title' placeholder='e.g. VPN disconnets during video calls' required/>
                    <p>Use a short title that describes the problem.</p>
                    <label htmlFor='issue'>Issue Description</label>
                    <textarea  id="issue" required placeholder="Describe the issue, when it started and what you've already tried."></textarea>
                    <p>Don't include passwords or other sensitive information.</p>
                    <div className='cat'>
                     <label htmlFor="category">Category *</label>
                    <select id="category" className="category" required>
                     <option value="">Select a category</option>
                    <option value="hardware">Hardware</option>
                    <option value="software">Software</option>
                   <option value="network">Network</option>
                   <option value="account">Account Access</option>
                  </select>
                    </div>
                    <div className='prio'>
                          <label htmlFor="pro">Priority *</label>
                    <select id="pro" className="pr" required>
                     <option value="">Select a priority</option>
                    <option value="high">HIGH</option>
                    <option value="medium">Medium</option>
                   <option value="low">LOW</option>
                  </select>
                    </div>
                    <div className='file-upload'>
                          <label htmlFor='fil'>File Upload</label>
                  <input type="file" id='fil'/>
                    </div>
                    <button type="button" className="cancel-btn"> Cancel</button>
                    <button type='submit'><i className="fa-regular fa-paper-plane"></i>Submit Ticket</button>
                </form>
            </div>
            <div className='instructions'> 
             <h3>Help us help you</h3>
             <h5>Describe what happened</h5>
             <p>Include any error message, the device or
             app effected, and when the issue started.</p>
             <h5>Choose the right priority</h5>
             <p>Use Critical only fro am outage that blocks
             essential work and has no workaround.</p>
             <h5>After you submit</h5>
             <p>Track progress and IT replies under My
             Tickets</p>
            </div>
        </main>
    </div>

</div>
  )
}
