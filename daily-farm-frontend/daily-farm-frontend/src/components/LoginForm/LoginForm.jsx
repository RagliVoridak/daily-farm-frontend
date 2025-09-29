import React, { useState } from "react";
import './LoginForm.css';
import '../AuthToggle/FormWrapper.css';
import '../AuthToggle/AuthToggle.css';
import { useNavigate } from "react-router-dom";
import { FaUser, FaTractor } from "react-icons/fa";

const LoginForm = ({ onToggle }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [isFarmer, setIsFarmer] = useState(false);

    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();

        const endpoint = isFarmer
            ? 'http://localhost:8080/api/auth/farmer/login'
            : 'http://localhost:8080/api/auth/user/login';


        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })

            });

            if (!response.ok) throw new Error('Login failed');

            const data = await response.json();
            localStorage.setItem('token', data.token);
            localStorage.setItem('userType', isFarmer ? 'farmer' : 'user');
            localStorage.setItem('username', data.username);
            setMessage(`Hello, ${data.username}`);

            navigate("/dashboard");

        } catch (error) {
            setMessage(`Something went wrong: ${error.message}`);
        }
    };

    return (
        <div className="form-wrapper">
            <h2>Choose a sign-in method</h2>
            <input
                id="toggle-login"
                className="toggleCheckbox"
                type="checkbox"
                checked={isFarmer}
                onChange={(e) => setIsFarmer(e.target.checked)}
            />
            <label htmlFor="toggle-login" className="toggleContainer">
                <div><FaUser /> Customer</div>
                <div><FaTractor /> Farmer</div>

            </label>

            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                />
                <button type="submit">Login</button>
                <p>{message}</p>
                <p style={{ color: 'white' }}>
                    Don't have an account? <span onClick={onToggle} style={{ cursor: 'pointer', color: 'blue' }}>Sign up</span>
                </p>
            </form>
        </div>
    );
};

export default LoginForm;
