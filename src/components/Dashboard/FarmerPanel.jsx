import React, { useEffect, useState } from "react";
import SurpriseBagForm from './SurpriseBagForm';
import SurpriseBagCard from "./SurpriseBagCard";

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

    const deleteBag = async (id) => {

        if(!token){
            alert(`You are not authorized`);
            return;
        }

        try {
            const response = await fetch(`http://localhost:8080/api/surprisebags/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: "Bearer " + token,
                },
            });
            if (!response.ok) throw new Error("Error deleting SurpriseBag");
            await fetchBags();

        } catch(error) {
            console.error("Error deleting bag: ", error);
            alert('Failed to delete bag');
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
                    <div className="flex flex-col gap-4">
                        {bags.map((bag) => (
                            <SurpriseBagCard key={bag.id} bag={bag} onDelete={deleteBag} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default FarmerPanel;
