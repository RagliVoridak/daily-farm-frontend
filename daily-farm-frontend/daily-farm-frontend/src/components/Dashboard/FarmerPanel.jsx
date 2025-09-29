import React, { useEffect, useState } from "react";
import SurpriseBagForm from './SurpriseBagForm';

const FarmerPanel = () => {
    const [farmName, setFarmName] = useState("");
    const [bags, setBags] = useState([]);
    const token = localStorage.getItem("token");

    const fetchBags = async () => {
        try {
            const response = await fetch("http://localhost:8080/api/surprisebags/my", {
                method: "GET",
                headers: {
                    Authorization: "Bearer " + token,
                },
            });
            if (!response.ok) throw new Error("Error in importing SurpriseBags");
            const data = await response.json();
            setBags(data);
        } catch (error) {
            console.error("Error: ", error);
        }
    };

    useEffect(() => {
        const savedFarmName = localStorage.getItem("farmName");
        if (savedFarmName) {
            setFarmName(savedFarmName);
        }
        fetchBags();
    }, []);

    return (
        <div className="max-w-3xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-1">Welcome, {farmName || 'Farmer'}</h1>

            <SurpriseBagForm onSuccess={fetchBags} />

            <div className="mt-10">
                <h3 className="text-xl font-bold mb-4">Your Surprise Bags</h3>
                {bags.length === 0 ? (
                    <p className="text-gray-500">Yet empty</p>
                ) : (
                    <ul className="space-y-4">
                        {bags.map((bag) => (
                            <li key={bag.id} className="border p-4 rounded shadow">
                                <h4 className="font-bold text-lg">{bag.title}</h4>
                                <p className="text-sm text-gray-700 mb-1">{bag.description}</p>
                                <p className="text-green-600 font-semibold">₪ {bag.price}</p>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default FarmerPanel;
