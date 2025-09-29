import React, { useState } from "react";
import '../AuthToggle/AuthToggle.css';

import { FaUser, FaTractor } from "react-icons/fa";
import MapSelector from "./MapSelector";

const RegisterForm = ({ onToggle }) => {
    const [isFarmer, setIsFarmer] = useState(false);
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [phone, setPhone] = useState("");
    const [country, setCountry] = useState("");
    const [address, setAddress] = useState("");
    const [location, setLocation] = useState("");




    const handleSubmit = async (e) => {
        e.preventDefault();

        const endpoint = isFarmer
            ? 'http://localhost:8080/api/auth/farmer/register'
            : 'http://localhost:8080/api/auth/user/register';


        const payload = isFarmer
            ? {
                email,
                password,
                farmName: username,
                phone,
                country,
                address,
                location
            }
            : {
                email,
                password,
                username,
                role: "USER"
            };

        try {
            const response = await fetch(endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) throw new Error("Registration failed");

            setMessage("Registration successful!");
            localStorage.setItem('username', username);
            if (isFarmer) {
                localStorage.setItem('farmName', username);
            }

            localStorage.setItem('userType', isFarmer ? 'farmer' : 'user');


            setTimeout(() => onToggle(), 1000);

        } catch (error) {
            setMessage(`Error: ${error.message}`);
        }
    };

    return (
        <div className="form-wrapper">
            <h2>Choose a sign-up plan</h2>

            <input
                id="toggle-register"
                className="toggleCheckbox"
                type="checkbox"
                checked={isFarmer}
                onChange={(e) => setIsFarmer(e.target.checked)}
            />
            <label htmlFor="toggle-register" className="toggleContainer">
                <div className="flex items-center justify-center gap-2">
                    <FaUser />
                    <span>Customer</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                    <FaTractor />
                    <span>Farmer</span>
                </div>

            </label>

            <form
                onSubmit={handleSubmit}
                className="space-y-4 bg-[#62a137] p-4 rounded-lg w-full max-w-md mx-auto mt-6">
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    required
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                    type="text"
                    placeholder="Phone"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    required
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    type="text"
                    placeholder="Country"
                    value={country}
                    onChange={e => setCountry(e.target.value)}
                    required
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    type="text"
                    placeholder="Address"
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    required
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <MapSelector setLocation={setLocation}/>

                <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
                >
                    Register
                </button>
                <p>{message}</p>
                <p style={{ color: 'white' }}>
                    Already have an account? <span onClick={onToggle} style={{ cursor: 'pointer', color: 'blue' }}>Login</span>
                </p>
            </form>
        </div>
    );
};

export default RegisterForm;
