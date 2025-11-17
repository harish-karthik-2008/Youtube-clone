import React from 'react'
import './Login.css'
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
  return (
    <div className='outer'>
        <button className='back-home' onClick={()=>navigate("/")}>Back</button>
    <div className='box'>
        <h1>Login</h1>
        <input type="text" placeholder='Username' className='input-box'/><br/>
        <input type="password" placeholder='Password' className='input-box'/><br/>
        <button className='submit-btn'>Submit</button>
    </div>
    </div>
  )
}

export default Login