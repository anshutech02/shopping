import { useState } from "react";
import './Register.css';
import {useNavigate, Link} from 'react-router-dom';
import axios from "axios";
import Navbar from "./Navbar";

function Register (){
    const navigate = useNavigate();

    const [fullname, setFullname] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleFullnameChange = (e) => {
        setFullname(e.target.value);
        console.log('Full Name:', e.target.value);
    }

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
        console.log('Email:', e.target.value);
    }

    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
        console.log('Password:', e.target.value);
    }

    const handleRegister = async (e) => {
    e.preventDefault();

    try {
        await axios.post(
            'http://localhost:5000/register',
            { fullname, email, password }
        );

        console.log('Registration successful');
        alert('Registration successful');
        navigate('/'); // Redirect to login page after successful registration

    } catch (error) {
        console.error(error);
        alert('Registration failed');
    }
};


    return(
        <div>
            <Navbar/>
      
        
        <section id="sign">
       <div class="signup-container">
        
        <h2>Register Your Account</h2>

        <form  onSubmit={handleRegister}>
            
            <label>Full Name</label>
            <input type="text" name="fullname" required placeholder="Enter your full name" onChange={handleFullnameChange} />

            <label>Email Address</label>
            <input type="email" name="email" required placeholder="Enter your email" onChange={handleEmailChange} />

            <label>Password</label>
            <input type="password" name="password" required minlength="6" placeholder="Create a password" onChange={handlePasswordChange} />

            <div className="terms">
                <input type="checkbox" required/>
                <span>I agree to the Terms & Conditions</span>
            </div>

            <button type="submit" >Sign Up</button>

            <div class="login-link">
                Already have an account? <Link to="/"> Login</Link>
            </div>

        </form>
    </div>
    </section>
      </div>

    );
}



export default Register;