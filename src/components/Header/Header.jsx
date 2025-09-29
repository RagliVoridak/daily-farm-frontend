import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import fruitLogo from '../../assets/DailyFarmIcon.png';
import fruitText from '../../assets/DailyFarmText.png';
import { CartContext } from '../../context/CartContext';

function Header() {
    const { cart } = useContext(CartContext);

    return (
        <header className="flex justify-between items-center bg-blue-500 text-white p-4">
            <div className="flex items-center gap-4">
                <img src={fruitLogo} alt="Logo" className="w-8 h-auto" />
                <img src={fruitText} alt="Text" className="h-6 object-contain translate-y-[2px]" />
            </div>

            <nav className="flex items-center gap-6">
                <Link to="/" className="hover:underline font-semibold">Home</Link>
                <Link to="/products" className="hover:underline font-semibold">Products</Link>
                <Link to="/about" className="hover:underline font-semibold">About</Link>

            </nav>
        </header>
    );
}

export default Header;


