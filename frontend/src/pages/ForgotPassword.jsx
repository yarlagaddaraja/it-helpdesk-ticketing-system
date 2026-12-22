import React from 'react'
import './ForgotPassword.css'
export default function ForgotPassword() {
  return (
    <div className='forgot-overlay'>
      <div className='forgot-page'>
       <h2>Forgot Password?</h2>
       <p>No Worries, enter your user account's email<br></br>
       and we will send you a password reset link.
       </p>
       <form className='formpage'>
        <label htmlFor='email'>Registered Email</label>
        <input id='email 'type='email' required placeholder='Enter your Registered Email'></input>
        <button type='submit'>Reset Password</button>
       </form>
      </div>
    </div>
  )
}
