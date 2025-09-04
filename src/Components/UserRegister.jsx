import React from 'react'

function UserRegister() {
  return (
    <div className="user-main">
        <div className="user-border">
            <form action="">
                <label htmlFor="">Name</label>
                <input 
                type="text" 
                placeholder='enter your name'/>

                <label htmlFor="">Email</label>
                <input 
                type="email"
                placeholder='enter your email' />

                <label htmlFor="">Phone number</label>
                <input 
                type="tel" pattern='[0-9],{10}'
                placeholder='enter the phone number' />

                <label htmlFor="">Password</label>
                <input 
                type="password"
                placeholder='enter the password' />

                <label htmlFor="">Confirm Password</label>
                <input type="password" 
                placeholder='Re-enter the password'/>
                
            </form>
        </div>
    </div>
  )
}

export default UserRegister