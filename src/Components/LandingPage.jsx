import React from 'react'
import {Link} from 'react-router-dom'
import '../styles/LandingPage.css';


function LandingPage() {
  return (
    <div className='LandingPage'>
        <h1>Welcome to login Page</h1>
        <br />
    <div className="Main">
       <div className="Option">
           
           <Link to="/admin-login" > 
           <img src="https://img.freepik.com/premium-vector/admin_313674-46544.jpg" alt="" />
           <h3>Admin</h3></Link>
        </div>

        <div className="Option">
          <Link to="/User-login">
          <img src="https://t4.ftcdn.net/jpg/02/29/75/83/360_F_229758328_7x8jwCwjtBMmC6rgFzLFhZoEpLobB6L8.jpg" alt="" />
          <h3>User</h3></Link>
        </div>
    </div>
        
    </div>
  )
}

export default LandingPage