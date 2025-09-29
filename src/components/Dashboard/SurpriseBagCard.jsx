import React from "react";

const SurpriseBagCard = ({ bag, onDelete }) => {
    const date = new Date(bag.createdDate);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice(-2);
    const imageUrl = bag.imagePath
        ? `http://localhost:8080${bag.imagePath}`
        : 'https://via.placeholder.com/300x200?text=No+Image';

    return (
        <div className="border p-4 rounded shadow w-full max-w-2xl flex justify-between items-start">
            <div className="flex-1 pr-6 flex flex-col space-y-2">
                <h3 className="font-bold text-lg">{bag.title}</h3>
                <p className="text-sm text-gray-700">{bag.description}</p>
                <p className="text-green-600 font-semibold">Price: {bag.price} ₪</p>
                <p className="text-sm text-gray-400">Quantity: {bag.quantity}</p>
                <p className="text-sm text-gray-400">Created: {`${day}/${month}/${year}`}</p>
                <p className="text-sm text-gray-400">Expires: {(() => {
                    const date = new Date(bag.expiration);
                    const day = String(date.getDate()).padStart(2, '0');
                    const month = String(date.getMonth() + 1).padStart(2, '0');
                    const year = String(date.getFullYear()).slice(-2);
                    return `${day}/${month}/${year}`;
                })()}</p>
                <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 mt-2 self-start"
                onClick={() => onDelete && onDelete(bag.id)}>Delete</button>
            </div>
                <div className="flex items-center justify-center border border-gray-300 rounded p-1">
                <img src={imageUrl} alt={bag.title} className="w-32 h-32 object-cover rounded"/>

            </div>
        </div>
    );
};

export default SurpriseBagCard;
