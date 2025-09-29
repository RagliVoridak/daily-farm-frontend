import {useEffect, useState} from "react";


function AuthProducts() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const token = localStorage.getItem('token');
        console.log('Token:', token);

        fetch('http://localhost:8080/api/products-auth', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => {
                console.log('Response status:', res.status);
                return res.json()
            })
            .then(data => {
                console.log('Products:', data);
                setProducts(data);
            })
            .catch(err => console.error('Loading error:', err));
    }, []);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
            {products.map(product => (
                <div key={product.id} className="border p-4 rounded shadow product-card flex flex-col md:flex-row gap-4 bg-white">
                    <div className="flex-1 md:pr-4">
                        <h2 className="text-xl font-bold">{product.title}</h2>
                        <p className="text-gray-600">{product.description}</p>
                        <hr className="my-3 border-t border-gray-300" />
                        <div className="text-sm text-gray-600 mt-4 leading-relaxed">
                            <p><strong>Farm:</strong> {product.farmName}</p>
                            <p><strong>Phone:</strong> {product.phone}</p>
                            <p><strong>Email:</strong> {product.email}</p>
                            <p><strong>Address:</strong> {product.address}</p>
                        </div>
                    </div>
                    <div className="w-60 flex flex-col items-center">

                    {product.imagePath && (
                        <img
                            src={`http://localhost:8080${product.imagePath}`}
                            alt={product.title}
                            className="w-40 h-40 object-cover rounded mb-4"
                        />
                    )}
                    <p>Price: {product.price} ₪</p>
                    <button className="mt-2 bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600">
                        Buy
                    </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default AuthProducts;