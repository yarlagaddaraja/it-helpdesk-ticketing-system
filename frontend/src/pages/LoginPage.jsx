import React from 'react'
import './LoginPage.css'
import { useState } from 'react'
import Register from './Register';
import ForgotPassword from './ForgotPassword';
export default function Login() {
   const [showRegister, setShowRegister]=useState(false);
   const[resetPassw0rd,setresetPassword]=useState(false);
  return (
    <div>
      <header>
      </header>
     <main>
      <section className='branding'>
        <div className='icon-box'>  <i id='headset'   className="fa-solid fa-headset"></i></div>
        <p className='help'>IT Help Desk</p>
        <p className='north'>NORTHSTAR</p>
        <br></br>
        <p className='n'>NORTHSTAR EMPLOYEE SERVICES</p>
        <h1 className='it'>IT support,
          <br></br>all in one place.</h1>
        <p className='con'>Report issues,track requests and stay in touch with the team helping you resolve them</p>
        <div className='ticket-card'>
          <i id='cs'  className="fa-solid fa-ticket"></i>
          <p className='tc'>TICKET UPDATE .HD-1048</p>
          <p className='vp'>VPN connection issue</p>
          <span className='inprogress'>In Progress</span>
        </div>
        <p>Your ticket is being handled by our IT team</p>
        <i id='icon' class="fa-solid fa-shield-halved"></i>
        <p className='footer'>For authorized Northstar employees only</p>
      </section>
      <section className='loginform'>
        <p className='emp'>EMPLOYEE PORTAL</p>
        <h1>Sign in</h1>
        <p className='text'>Use your work email to access IT Help Desk.</p>
       <form className='login'>
        <label htmlFor='email'>Work email</label>
        
        <input id='email' name='email' type="email" placeholder='alex.morgan@northstar.com' required autoComplete='email'></input>
        
        <label htmlFor='password'>Password</label>
       
        <input id='password' name='password' type="password" placeholder='Enter your  password' required autoComplete="current-password"></input>
       
        <a href='#' onClick={(e)=>{e.preventDefault(); setresetPassword(true);}}>Forgot password?</a>
    
        <button type='submit'>Log in </button>
    <div className='register'>
        <p>New to IT Help Desk?</p>
        <a href='#' onClick={(e)=> {e.preventDefault(); setShowRegister(true);}} className='reg'>Register</a>
        </div>
        <a href='#' className='admin'>IT administrator sign-in</a>
       </form>
      </section>
       {/* Register popup condition */}
            {showRegister && <Register onClose={()=>setShowRegister(false)} />}
       {/*forgot password popup condition*/}
       {resetPassw0rd &&<ForgotPassword onClose={()=>setresetPassword(false)}/>}
     </main>
    </div>
  );
}
