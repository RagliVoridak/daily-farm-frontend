import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from '../../components/Header/Header';
import RegisterForm from "../RegisterForm/RegisterForm.jsx";
import Footer from '../../components/Footer/Footer';
import Home from '../../pages/Home/Home.jsx';
import Login from '../../pages/Login/Login.jsx';
import Products from '../../pages/Products';
import About from '../../pages/About/About.jsx';
import Dashboard from '../../components/Dashboard/Dashboard';
import './App.css';

function App() {
    return (
        <Router>
            <Header />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<RegisterForm />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/about" element={<About />} />
                </Routes>
            </main>
            <Footer />
        </Router>
    );
}

export default App;
