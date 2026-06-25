import { useNavigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import './login.css';
import Navbar from './Navbar';


function Login(){
    const navigate = useNavigate();

    const gotodashboard = () => {
        navigate('/dash');
    };

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    // login function button
   const handleLogin = async (e) => {
    e.preventDefault();

    try {
        const response = await axios.post(
            'http://localhost:5000/login',
            { email, password }
        );

        console.log(response.data);
        alert(response.data.message || "Login successful");
        navigate('/banner');

    } catch (error) {
        console.log(error);

        if (error.response) {
            alert(error.response.data.message);
        } else {
            alert("Server not responding");
        }
    }
};

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
        console.log('Email:', e.target.value);
    } 

    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
        console.log('Password:', e.target.value);
    }

    // useEffect(()=>{
    //     alert("login page render")
    // },[])

    
    return(
    
        
        <div id="log">
        <div className="login-container">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
        <label>Email</label>
        <input type="text" placeholder="Enter Email" required onChange={handleEmailChange} />
        <label>Password</label>
        <input type="password" placeholder="Enter Password" required onChange={handlePasswordChange} />
        <button type="submit" >Login</button>
        </form>
        <div className="footer-link">
        Don't have an account? <Link to="/register">Sign up</Link></div>
       </div>
       <button onClick={gotodashboard}>go to dashboard</button>
       </div>

    );
}

export default Login;