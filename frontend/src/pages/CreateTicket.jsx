
import React from 'react'
import Sidebar from '../Components/Sidebar'
import Navbar from '../Components/Navbar'
import './CreateTicket.css'

export default function CreateTicket() {
  return (
   <div className="dashboard">

    <aside className="sidebar">
        <Sidebar />
    </aside>

    <div className="dashboard-content">

        <Navbar />

        <main className="create-ticket-content">

            <div className='tk'>
             <p>EMPLOYE SUPPORT</p>
            <h1>Create Support Ticket</h1>
            <h6 className='p1'>Tell us what's wrong and the IT team will help you get it sorted.</h6>
            </div>

            <div className='fo-inst-content'>

                <form className='form-info'>

                    <h2>Ticket information</h2>
                    <p>Fields marked with an asterisk(*) are required.</p>

                    <hr className="form-divider" />

                    <div className='tc'>
                        <label htmlFor='tc-title'>Ticket Title *</label>
                        <input id='tc-title' placeholder='e.g. VPN disconnets during video calls' required/>
                    </div>

                    <p>Use a short title that describes the problem.</p>

                    <div className='tc-description'>
                        <label htmlFor='issue'>Issue Description *</label>
                        <textarea id="issue" required placeholder="Describe the issue, when it started and what you've already tried."></textarea>
                    </div>

                    <p>Don't include passwords or other sensitive information.</p>

                    {/* Category and Priority */}
                    <div className='category-priority'>

                        <div className='cat'>
                            <label htmlFor="category">Category *</label>
                            <select id="category" className="category" required>
                                <option value="">Select a category</option>
                                <option value="hardware">Hardware</option>
                                <option value="software">Software</option>
                                <option value="network">Network</option>
                                <option value="account">Account Access</option>
                                <option value="other">Other</option>
                            </select>
                            <p>Hardware, Software, Network, Account/Login, Other</p>
                        </div>

                        <div className='prio'>
                            <label htmlFor="pro">Priority *</label>
                            <select id="pro" className="pr" required>
                                <option value="">Select a priority</option>
                                <option value="critical">Critical</option>
                                <option value="high">HIGH</option>
                                <option value="medium">Medium</option>
                                <option value="low">LOW</option>
                            </select>
                            <p>Low, Medium, High, Critical</p>
                        </div>

                    </div>

                    <div className='file-upload'>
                        <label htmlFor='fil'>File Upload</label>
                        <input type="file" id='fil'/>
                    </div>

                    <hr className="form-divider1" />

                    {/* Form buttons */}
                    <div className='form-actions'>

                        <button type="button" className="cancel-btn">
                            Cancel
                        </button>

                        <button type='submit' className="submit">
                            <i className="fa-regular fa-paper-plane"></i>
                            Submit Ticket
                        </button>

                    </div>

                </form>

                <div className='instructions'>

                    <i className="fa-solid fa-circle-info"></i>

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

            </div>
        </main>
    </div>

</div>
  )
}
