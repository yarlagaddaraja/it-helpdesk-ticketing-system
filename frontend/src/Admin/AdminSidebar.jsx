
import React from 'react';
import './AdminSidebar.css';
import { NavLink } from 'react-router-dom';

export default function AdminSidebar() {
  return (
    <aside className="Admin-sidebar">

      {/* Sidebar Header */}
      <i className="fa-solid fa-headset"></i>

      <h2 className="h-1">IT Help Desk</h2>
      <p className="Admin-workspace">ADMIN WORKSPACE</p>

      {/* Navigation */}
      <nav className="Admin-nav">

        <NavLink to="/admindashboard" >
          <i className="fa-solid fa-border-all"></i>
          Dashboard
        </NavLink>

        <NavLink to="/tickets">
          <i className="fa-solid fa-ticket"></i>
          Tickets
        </NavLink>

        <NavLink to="/users">
          <i className="fa-solid fa-users"></i>
          Users
        </NavLink>

        <NavLink to="/knowlwedge-base">
          <i className="fa-solid fa-book-open"></i>
          Knowledge Base
        </NavLink>

        <NavLink to="/ai-assistant">
          <i className="fa-solid fa-hexagon-nodes-bolt"></i>
          AI Assistant
        </NavLink>

        <NavLink to="/reports">
          <i className="fa-solid fa-chart-line"></i>
          Reports
        </NavLink>

        <NavLink to="/settings">
          <i className="fa-solid fa-gear"></i>
          Settings
        </NavLink>

      </nav>

      {/* Sidebar Footer */}
      <footer className="Admin-footer">

        <a href="/login" className="log">
          <i className="fa-solid fa-right-from-bracket"></i>
          Logout
        </a>

        <div className="Admin-brand">
          <i className="fa-solid fa-shield-halved ic"></i>

          <div>
            <h5>Northstar</h5>
            <p>Internal support</p>
          </div>
        </div>

      </footer>

    </aside>
  );
}
