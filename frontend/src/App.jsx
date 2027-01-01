import React from 'react'
import LoginPage from './pages/LoginPage'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import EmployeeDashboard from './pages/EmployeeDashboard'
import Sidebar from './Components/Sidebar'
import Navbar from './Components/Navbar'
import CreateTicket from './pages/CreateTicket'
import MyTickets from './pages/MyTickets'
import AdminDashboard from '../src/Admin/AdminDashboard'
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<LoginPage/>}/>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/ForgotPassword" element={<ForgotPassword/>}></Route>
        <Route path="/Sidebar" element={<Sidebar/>}></Route>
        <Route path="/EmployeeDashboard" element={<EmployeeDashboard/>}></Route>
        <Route path="/CreateTicket" element={<CreateTicket/>}></Route>
        <Route path="MyTickets/" element={<MyTickets/>}></Route>
        <Route path="/admindashboard" element={<AdminDashboard/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

