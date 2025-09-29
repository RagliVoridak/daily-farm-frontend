import React from "react";

const ClientPanel = () => {
    return (
        <div className="p-4 bg-blue-100 rounded-2xl shadow">
            <h2 className="text-xl font-bold mb-4">Welcome, Client! 🛒</h2>
            <ul className="list-disc ml-6 space-y-2">
                <li>Browse available products</li>
                <li>Place orders from farmers</li>
                <li>Manage your profile and preferences</li>
                <li>Track your order history</li>
            </ul>
        </div>
    );
};

export default ClientPanel;