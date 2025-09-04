import React from 'react'
import LandingPage from './Components/LandingPage'
import AdminLogin from './Components/AdminLogin'
import UserLogin from './Components/UserLogin'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import AdminRegister from './Components/AdminRegister'
import {ToastContainer} from 'react-toastify'
import AdminHomePage from './Components/adminHomePage'
import UserRegister from './Components/UserRegister'



function App() {
  return (
    <div className='App'>
      <BrowserRouter>
      <Routes>
        < Route path="/" element={<LandingPage/>}/>
        <Route path="admin-login" element={<AdminLogin/>}></Route>
        <Route path="user-login" element={<UserLogin/>}></Route>
        <Route path="admin-register" element={<AdminRegister/>}></Route>
        <Route path='adminHomePage' element={<AdminHomePage/>}></Route>
        <Route path='user-register' element={<UserRegister/>}></Route>

      </Routes>
       <ToastContainer/>
      </BrowserRouter>
     
    </div>

  )
}

export default App