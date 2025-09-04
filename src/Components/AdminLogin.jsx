import React, { useEffect, useState } from 'react'
import {Link} from 'react-router-dom'
import '../Styles/AdminLogin.css'
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';



function AdminLogin() {

  let[username, setUsername]= useState("");
  let[password, setPassword]= useState("");

  let[admin, setAdmin] = useState([])

  useEffect(()=>{
    axios.get("http://localhost:5000/admin")
  .then((res)=>{
    console.log(res)
    setAdmin(res.data);
  })
  .catch((err)=>{
    console.log(err)
  })
  },[])

 

 let temp = admin.filter((admin)=>{
  return admin.email === username && admin.password===password

 })
 console.log(temp)

 let navigate = useNavigate();

 function validate_admin(e){
  e.preventDefault()
  if(temp.length>0){
    toast.success("login successful")
     navigate('/adminHomePage')
  }
 
  else{
    toast.error("Invalid details")
  }
 }


  return (
    <div className="AdminLogin">
      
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
        
        
        <button onClick={validate_admin}>Login</button>
        <span>
          New User? <Link to='/admin-register'>Register</Link>
        </span>
      </form>
      </div>
    </div>
  )
}

export default AdminLogin