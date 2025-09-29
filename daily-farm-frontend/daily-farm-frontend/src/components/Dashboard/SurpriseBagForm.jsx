import React, { useState } from 'react';

const SurpriseBagForm = ({ onSuccess }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        quantity: '',
        price: '',
        expiration: '14',
        image: null,
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: files ? files[0] : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = new FormData();
        for (const key in formData) {
            form.append(key, formData[key]);
        }

        try {
            const res = await fetch('http://localhost:8080/api/surprisebags/add', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
                body: form,
            });

            if (res.ok) {
                alert('Surprise bag created!');
                onSuccess?.();
            } else {
                const error = await res.text();
                console.error(error);
                alert('Error creating bag');
            }
        } catch (err) {
            console.error(err);
            alert('Error creating bag');
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="w-full p-4 bg-white shadow rounded flex flex-col gap-6"
        >
        <h2 className="text-xl font-bold">Create a Surprise Bag</h2>

            <input
                name="title"
                placeholder="Product name"
                value={formData.title}
                onChange={handleChange}
                required
                className="border border-gray-300 px-4 py-2 rounded w-full bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />


            <input
                name="quantity"
                type="number"
                placeholder="Quantity"
                value={formData.quantity}
                onChange={handleChange}
                className="w-full mb-2 py-3 p-2 border rounded"
                required
            />

            <input
                name="price"
                type="number"
                placeholder="Price"
                value={formData.price}
                onChange={handleChange}
                className="w-full mb-2 p-2 border rounded"
                required
            />

            <textarea
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                className="w-full mb-2 p-2 border rounded"
                required
            />

            <select
                name="expiration"
                value={formData.expiration}
                onChange={handleChange}
                className="w-full mb-2 p-2 border rounded"
            >
                <option value="7">1 week</option>
                <option value="14">2 weeks</option>
                <option value="21">3 weeks</option>
            </select>

            <input
                name="image"
                type="file"
                onChange={handleChange}
                className="w-full mb-4"
            />

            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
                Create
            </button>
        </form>
    );
};

export default SurpriseBagForm;