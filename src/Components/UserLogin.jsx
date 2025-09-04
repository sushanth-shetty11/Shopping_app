import React, { useState } from 'react'
import {Link} from 'react-router-dom'
import '../Styles/UserLogin.css'



function UserLogin() {

  let[username, setUsername]= useState("");
  let[password, setPassword]= useState("");

 function validation(){
  if(username==='sushanth' && password==='1234'){
    alert("login successful")
  }else{
    alert("invalid username or password")
  }
 }


  return (
    <div className="UserLogin">
      
      <div className="border">
     
        <form action="">
          <div className='welcome'>
            <h2>Welcome Back</h2>
          </div>
        <div className="form">
          <label htmlFor="Placeholder">Username: </label>
        <input 
        value ={username} onChange={(e)=>{setUsername(e.target.value)}}
        type="text" />
        
        </div>
        <div className="form">
          <label htmlFor="Placeholder">Password: </label>
        <input value={password} onChange={(e)=>{setPassword(e.target.value)}} type="password" />
      
        </div>
        
        
        <button onClick={validation}>Login</button>
        <span>
          New User? <Link to='/user-register'>Register</Link>
        </span>
      </form>
      </div>
    </div>
  )
}

export default UserLogin