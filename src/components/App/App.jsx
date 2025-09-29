import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from "../Header/Header";
import Footer from '../../components/Footer/Footer';
import Home from '../../pages/Home/Home.jsx';
import Login from '../../pages/Login/Login.jsx';
import PublicProducts from '../../pages/Products/PublicProducts';
import About from '../../pages/About/About.jsx';
import Dashboard from '../../components/Dashboard/Dashboard';
import Navbar from "../Dashboard/Navbar";
import { CartProvider } from '../../context/CartContext';
import CartPage from '../../pages/Cart/CartPage';
import CompleteProfile from "../Dashboard/CompleteProfile";


const RequireFarmer = ({ children }) => {
    const token = localStorage.getItem("token");
    const role = (localStorage.getItem("role") || "").toLowerCase();
    if (!token) return <Navigate to="/login" replace />;
    if (role !== "farmer") return <Navigate to="/" replace />;
    return children;
};

function App() {
    const token = localStorage.getItem('token');
    const location = useLocation();
    const role = localStorage.getItem("role");

    const guestPaths = ['/', '/login', '/products', '/about'];
    const userId = localStorage.getItem("userId");

    return (
        <CartProvider>
            <div className="min-h-screen flex flex-col">

                {guestPaths.includes(location.pathname) && <Header />}
                {!guestPaths.includes(location.pathname) && token && <Navbar />}


                <main className="flex-1">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/products" element={<PublicProducts />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/profile" element={
                            <RequireFarmer>
                                <CompleteProfile />
                            </RequireFarmer>
                        }
                               />
                        {token && role !== 'Farmer' ? (
                            <>
                                <Route path="/dashboard" element={<Dashboard />} />
                                <Route path="/cart" element={<CartPage userId={userId}/>} />
                            </>

                        ) : (
                            <Route path="/dashboard" element={<Navigate to="/login" />} />
                        )}
                    </Routes>
                </main>
                <Footer />
            </div>
        </CartProvider>

    );
}

export default App;
