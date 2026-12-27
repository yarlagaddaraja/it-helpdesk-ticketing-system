import React from 'react'
import './ForgotPassword.css'
export default function ForgotPassword({onClose}) {
  return (
    <div className='forgot-overlay'>
      <div className='forgot-page'>
        <button className='cl-btn' onClick={onClose}>x</button>
       <h2>Forgot Password?</h2>
       <p>No Worries, enter your user account's email<br></br>
       and we will send you a password reset link.
       </p>
       <form className='formpage'>
        <label htmlFor='email'>Registered Email</label>
        <div className="input-container">
        <i  id='ic' className="fa-regular fa-envelope"></i>
        <input id='email 'type='email' required placeholder='alex.morgan@northstar.com'></input>
        </div>
        <button className='reg-1' type='submit'>Reset Password</button>
       </form>
      </div>
    </div>
  )
}
