import React, { useState } from 'react';
import SurpriseBagCard from './SurpriseBagCard'

const SurpriseBagForm = ({ onSuccess }) => {

    function getFutureDate(days) {
        const now = new Date();
        now.setDate(now.getDate() + parseInt(days));
        return now.toISOString().split('T')[0];
    }

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        quantity: '',
        price: '',
        expiration: '14',
        image: null,
    });

    const [createdBag, setCreatedBag] = useState(null);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: files ? files[0] : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.image) {
            alert('Please add picture to surprise bag!');
            return;
        }

        const expirationDate = getFutureDate(formData.expiration);
        const formDataToSend = new FormData();

            formDataToSend.append('title', formData.title);
            formDataToSend.append('description', formData.description);
            formDataToSend.append('quantity', formData.quantity);
            formDataToSend.append('price', formData.price);
            formDataToSend.append('expiration', expirationDate);
            if (formData.image){
                formDataToSend.append('file', formData.image);
        }

        try {
            const res = await fetch('http://localhost:8080/api/surprisebags/add', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
                body: formDataToSend,
                credentials: 'include',
            });

            if (!res.ok) {
                const error = await res.text();
                console.error(error);
                alert('Error creating bag' + error);
                return;
            }

            setFormData({
                title: '',
                description: '',
                quantity: '',
                price: '',
                expiration: '14',
                image: null,
            });

                onSuccess?.();

    } catch (err) {
            console.error(err);
            alert('Error creating bag');
        }
    };

    return (
        <>
        <form
            onSubmit={handleSubmit}
            className="w-full p-4 bg-white shadow rounded flex flex-col gap-6"
        >
        <h2 className="text-xl font-bold">Create a Surprise Bag</h2>
            <div className="flex gap-4 items-start">
                {/*Title*/}
                <div className="flex flex-col gap-1 w-[320px]">
                    <div className="flex items-center gap-4">
                        <input
                            name="title"
                            placeholder="1. Product name"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            className="w-80 py-2 p-2 border rounded"
                        />
                    </div>
                    <p className="text-sm text-gray-600">
                        <strong className="text-gray-800">Advice!</strong> Suggest an attractive name, up to 3–4 words, such as “Tomato from Nahariya”
                    </p>
                </div>

                {/*Quantity*/}
                <div className="flex items-center gap-4 w-52">
                    <input
                        name="quantity"
                        type="number"
                        placeholder="2. Quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        className="w-full mb-2 py-2 p-2 border rounded"
                        required
                    />
                </div>
                {/*Price*/}
                <div className="flex items-center gap-4">
                    <input
                        name="price"
                        type="number"
                        placeholder="3. Price"
                        value={formData.price}
                        onChange={handleChange}
                        className="w-full mb-2 py-2 p-2 border rounded"
                        required
                    />
                </div>
            </div>
            {/*Description*/}
            <div className="flex flex-col gap-1 w-full">
                <div className="flex items-center gap-4">
                    <textarea
                        name="description"
                        placeholder="4. Description"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full mb-2 p-2 border rounded"
                        required
                    />
                </div>
                    <p className="text-sm text-gray-600">
                        <strong className="text-gray-800">Advice! </strong>
                        Include the place of origin and the natural quality of
                        the product, describe its freshness and seasonality, and
                        add a touch of emotion to create a warm and trustworthy
                        image.  For example: <em>“Tomatoes from Nahariya — juicy,
                        fragrant, and ripe, just like from grandma’s garden!
                        Handpicked at the seaside family farm “Rachel & Yossi”
                        in the heart of Nahariya. We grow our vegetables using
                        traditional methods — without chemicals, with care for
                        nature, and love for what we do. These tomatoes are
                        perfect for salads, toasts, or homemade pasta. Taste
                        the true flavor of summer!”</em>
                    </p>
            </div>
            {/*Expiration*/}
            <div className="flex gap-4">
                <div className="flex items-center gap-4">
                    <select
                        name="expiration"
                        value={formData.expiration}
                        onChange={handleChange}
                        className="w-40 mb-2 py-2 p-6 border rounded"
                    >
                        <option value="7">1 week</option>
                        <option value="14">2 weeks</option>
                    </select>
                </div>

                {/*Image*/}
                <div className="flex items-center gap-4">
                    <input
                        name="image"
                        type="file"
                        onChange={handleChange}
                        className="w-full mb-4"
                    />
                </div>

            </div>
                <button type="submit" className="w-52 bg-blue-500 text-white px-4 py-2 rounded">
                    Create
                </button>
        </form>
    </>
    );
};

export default SurpriseBagForm;