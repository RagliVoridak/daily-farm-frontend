import React, { useEffect, useState } from "react";
import FarmerPanel from "./FarmerPanel";
import ClientPanel from "./ClientPanel";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const [role, setRole] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const savedRole = localStorage.getItem("userType");

        if (!savedRole) {
            navigate("/");
        } else {
            setRole(savedRole);
        }
    }, [navigate]);

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />
            <div className="p-4">
                {role === "farmer" && <FarmerPanel />}
                {role === "user" && <ClientPanel />}
                {!role && <p>Loading...</p>}
            </div>
        </div>
    );
};

export default Dashboard;
