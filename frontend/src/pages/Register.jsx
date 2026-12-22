import React from 'react'
import './Register.css'
export default function Register({onClose}) {
  return (
    <div className='register-overlay'>
      <main className='register-page'>
        <button className='close-btn' onClick={onClose}>X</button>
      <h1>CREATE EMPLOYEE ACCOUNT</h1>
      <p> Register to access IT Help desk</p>
      <form>
        <div className='form-group'>
        <label htmlFor='fullname'>Full Name</label>
        <input id='fullname' type='text' placeholder='Enter Your Full Name' required></input>
        </div>
        <div className='form-group'>
        <label htmlFor='email'>Work Email</label>
        <input id='email' type='email' placeholder='Enter Your Work Email' required></input>
        </div>
        <div className='form-group'>
        <label htmlFor='empid'>Employee Id</label>
        <input id='empid' placeholder='Enter Your Employee Id' required></input>
        </div>
        <div className='form-group'>
        <label htmlFor='password'>Password</label>
        <input id='password' type='password' placeholder='Enter Your Password' required></input>
        </div>
        <button className='Register' type='Register'>Register</button> 
      </form>
      </main>
    </div>
  )
}
