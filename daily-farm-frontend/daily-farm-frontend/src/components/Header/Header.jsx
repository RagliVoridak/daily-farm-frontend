import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import fruitLogo from '../../assets/DailyFarmIcon.png';
import fruitText from '../../assets/DailyFarmText.png';

function Header() {
    return (
        <header className="header">
            <div className="logo-area">
                <img src={fruitLogo} alt="Logo" className="logo-image" />
                <img src={fruitText} alt="Text" className="logo-text" />
            </div>

            <nav className="nav">
                <Link to="/">Home</Link>
                <Link to="/products">Products</Link>
                <Link to="/about">About</Link>
            </nav>
        </header>
    );
}

export default Header;
