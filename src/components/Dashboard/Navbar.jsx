import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation } from 'react-router-dom';
import fruitLogo from "../../assets/DailyFarmIcon.png";
import fruitText from "../../assets/DailyFarmText.png";
import { ShoppingCart } from "lucide-react";
import { CartContext } from "../../context/CartContext";

const Navbar = () => {
    const { cart = [] } = useContext(CartContext);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const location = useLocation();
    const rawRole = localStorage.getItem("role");
    const role = rawRole ? rawRole.toLowerCase() : null;

    useEffect(() => {
        const token = localStorage.getItem("token");
        setIsLoggedIn(!!token);
    }, [location.pathname]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        window.location.href = "/";
    };

    const hideNavbarPaths = ['/', '/login', '/register'];
    if (hideNavbarPaths.includes(location.pathname)) {
        return null;
    }

    return (
        <nav className="flex justify-between items-center bg-blue-500 text-white p-4">
            <div className="flex items-center gap-4">
                <img src={fruitLogo} alt="Logo" className="w-8 h-auto" />
                <img src={fruitText} alt="Text" className="h-6 object-contain translate-y-[2px]" />
            </div>

            <div className="flex items-center gap-6">
                {isLoggedIn && role !== 'farmer' && (
                    <Link to="/cart" className="relative">
                        <ShoppingCart size={24} />
                        {cart.length > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full px-2 text-xs">
                {cart.length}
              </span>
                        )}
                    </Link>
                )}
                {isLoggedIn && role === "farmer" && (
                    <Link to="/profile"
                          className="bg-white/20 px-3 py-1 rounded hover:bg-white/30 transition"
                          aria-label="Open fermer's profile">
                        Profile
                    </Link>
                )}
                <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded hover:bg-red-600">
                    Logout
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
