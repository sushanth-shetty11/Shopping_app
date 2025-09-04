import axios from 'axios';
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import '../Styles/AdminRegister.css'

function AdminRegister() {

    let[admin, setAdmin]= useState({
        name:"",
        email:"",
        phone:"",
        password:"",
        re_password:"",
    })

    function handleChange(e){
        let{value, name}= e.target;
        setAdmin((prevState)=>({
            ...prevState,
          [name]: value,  
        }))
    }
    console.log(admin)

    function add_admin(){
        axios.post("http://localhost:5000/admin",admin)
        .then((res)=>{
            console.log(res);
            alert("admin created successfully")
        }).catch((err)=>{
            console.log(err)
            alert("admin invalid")
        });
    }

  return (
    <div className="main">
        <div className="Admin-border">
            <form onSubmit={add_admin} action="">
                <label htmlFor="">Name: </label>
                <input required
                name='name' 
                onChange={handleChange}
                type="text" 
                value={admin.name}
                placeholder='enter your name'/>
                
                <label htmlFor="">Email:</label>
                <input 
                name='email' 
                onChange={handleChange}
                type="email" 
                value={admin.email}
                placeholder='enter your email' />

                <label htmlFor="">Phone number:</label>
                <input 
                name='phone' type="tel" pattern='[0-9]{10}'
                onChange={handleChange} 
                value={admin.phone}
                placeholder='enter the phone number' />

                <label htmlFor="">Password</label>
                <input 
                name='password'
                onChange={handleChange} 
                type="password" 
                value={admin.password}
                placeholder='enter the password'/>

                <label htmlFor="">Confirm Password</label>
                <input 
                name='re_password' 
                onChange={handleChange}
                type="password" 
                value={admin.re_password}
                placeholder='Re-enter the password'/>
                <button>Register</button>
            </form>
        </div>
    </div>
  )
}

export default AdminRegister



// steps 
// 1. create a form
// 2. create useState variable with object key name 
// 3. declare handle change function
// 4. add name, value, onchange into input Tags 
// 5. implementation of handle change 
// 6. implementation of axios