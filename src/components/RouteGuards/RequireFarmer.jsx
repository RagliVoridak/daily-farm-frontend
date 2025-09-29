import React from "react";
import { Navigate } from "react-router-dom";

export default function RequireFarmer({ children }) {
    const token = localStorage.getItem("token");
    const role = (localStorage.getItem("role") || "").toLowerCase();
    if (!token) return <Navigate to="/login" replace />;
    if (role !== "farmer") return <Navigate to="/" replace />;
    return children;
}
