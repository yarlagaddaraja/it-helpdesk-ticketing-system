import React from 'react'
import LoginPage from './pages/LoginPage'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<LoginPage/>}/>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/ForgotPassword" element={<ForgotPassword/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

