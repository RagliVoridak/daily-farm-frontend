import React, { useState } from 'react';
import './Home.css';
import LoginForm from '../../components/LoginForm/LoginForm';
import RegisterForm from '../../components/RegisterForm/RegisterForm';
import farmImage from '../../assets/FarmLife.jpg';

function Home() {
    const [showRegister, setShowRegister] = useState(false);

    return (
        <div className="home-split-container">
            <div className="home-left">
                <img src={farmImage} alt="Farm" className="home-banner-image" />
                <h2>Welcome to Daily Farm</h2>
                <p>
                    Fresh, local, and directly from farmers to your table. Daily Farm is your
                    bridge to quality. We connect you with small, local farms that grow with care —
                    so you can enjoy food that’s not just fresh, but meaningful.
                </p>
            </div>
            <div className="home-right">
                <div className="form-wrapper">
                    <div className={`form-content ${showRegister ? '' : 'active'}`}>
                        <LoginForm onToggle={() => setShowRegister(true)} />
                    </div>
                    <div className={`form-content ${showRegister ? 'active' : ''}`}>
                        <RegisterForm onToggle={() => setShowRegister(false)} />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;
