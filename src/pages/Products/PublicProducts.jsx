import { useEffect, useState } from "react";

function PublicProducts() {
    const [bags, setBags] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("http://localhost:8080/api/public/surprise-bags")
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Error: ${response.status}`);
                }
                return response.json();
            })
            .then((data) => setBags(data))
            .catch((err) => {
                console.error("Loading error:", err);
                setError("can't load the products");
            });
    }, []);

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Surprise Bags</h1>
            {error && <p className="text-red-500">{error}</p>}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {bags.map((bag) => (
                    <div
                        key={bag.id}
                        className="border rounded-lg shadow p-4 bg-white flex flex-col md:flex-row gap-4"
                    >
                        {/* Левая часть — описание */}
                        <div className="flex-1 md:pr-4">
                            <h2 className="text-xl font-semibold mb-2">{bag.title}</h2>
                            <p className="mb-4">{bag.description}</p>
                        </div>

                        {/* Правая часть — фото и информация под ним */}
                        <div className="w-60 flex flex-col items-center">
                            <img
                                src={`http://localhost:8080${bag.imagePath}`}
                                alt={bag.title}
                                className="w-40 h-40 object-cover rounded mb-2"
                            />
                            <p>
                                <strong>Price:</strong> {bag.price} ₪
                            </p>
                            <p>
                                <strong>Farm:</strong> {bag.farmName}
                            </p>
                            <button
                                className="mt-2 bg-yellow-500 text-white py-2 px-4 rounded cursor-not-allowed w-full"
                                disabled
                            >
                                Login to buy
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default PublicProducts;
