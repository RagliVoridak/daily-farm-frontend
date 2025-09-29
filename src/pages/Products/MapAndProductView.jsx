import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import React, { useContext, useEffect, useState } from "react";
import { CartContext } from "../../context/CartContext";
import "leaflet/dist/leaflet.css";
import L from "leaflet";


const customIcon = new L.Icon({
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],

});

const redIcon = new L.Icon({
    iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
});



const MapAndProductView = () => {
    const [products, setProducts] = useState([]);
    const { addToCart } = useContext(CartContext);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [userLocation, setUserLocation] = useState(null);


    useEffect(() => {
        const token = localStorage.getItem("token");
        fetch("http://localhost:8080/api/products-auth", {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((res) => res.json())
            .then((data) => {
                setProducts(data);
            })
            .catch((err) => console.error("Error loading products:", err));

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    setUserLocation([latitude, longitude]);
                },
                (error) => {
                    console.warn("Geolocation error:", error);
                }
            );
        }
    }, []);

    return (
        <div className="flex h-screen">

            <div className="w-1/2 p-4">
                <div className="h-[70vh] rounded-lg shadow border overflow-hidden mt-2 ml-2 mb-4">
                    {userLocation && (
                    <MapContainer center={userLocation} zoom={13} className="w-full h-full">
                        <RecenterMap center={userLocation} />
                        <TileLayer
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            attribution="&copy; OpenStreetMap contributors"
                        />


                        {products.map(
                            (product) =>
                                product.latitude &&
                                product.longitude && (
                                    <Marker
                                        key={product.id}
                                        position={[product.latitude, product.longitude]}
                                        icon={customIcon}
                                        eventHandlers={{
                                            click: () => setSelectedProduct(product),
                                        }}
                                    />
                                )
                        )}


                        <Marker position={userLocation} icon={redIcon}>
                            <Popup>This is you</Popup>
                        </Marker>
                    </MapContainer>
                    )}
                </div>
            </div>

            <div className="w-1/2 p-6 overflow-y-auto bg-white">
                {selectedProduct ? (
                    <div className="border p-4 rounded shadow bg-white">

                        <h2 className="text-xl font-bold mb-2">{selectedProduct.title}</h2>
                        <p className="text-gray-600 mb-4">{selectedProduct.description}</p>
                        <hr className="mb-4 border-gray-50" />

                        <div className="flex flex-col md:flex-row justify-between gap-4">
                            <div className="text-sm text-gray-600 leading-relaxed md:w-2/3">
                                <p><strong>Farm:</strong> {selectedProduct.farmName}</p>
                                <p><strong>Phone:</strong> {selectedProduct.phone}</p>
                                <p><strong>Email:</strong> {selectedProduct.email}</p>
                                <p><strong>Placed:</strong> {new Date (selectedProduct.createdDate).toLocaleDateString()}</p>
                                {selectedProduct.address && (
                                    <p><strong>Address:</strong> {selectedProduct.address}</p>
                                )}
                                <p className="mt-4 text-lg font-semibold">
                                    Price: {selectedProduct.price} ₪
                                </p>
                            </div>

                            {selectedProduct.imagePath && (
                                <div className="md:w-1/3 flex justify-center">
                                    <img
                                        src={`http://localhost:8080${selectedProduct.imagePath}`}
                                        alt={selectedProduct.title}
                                        className="w-36 h-36 object-cover rounded"
                                    />
                                </div>
                            )}


                        </div>
                        <button
                            className="w-52 bg-blue-500 text-white px-4 py-2 rounded mt-4"
                            onClick={() => addToCart(selectedProduct)}
                        >
                            Buy
                        </button>
                    </div>
                ) : (
                    <p className="text-gray-500">Choose a product by clicking a marker</p>
                )}
            </div>
        </div>
    );
};

import { useMap } from "react-leaflet";

const RecenterMap = ({ center }) => {
    const map = useMap();
    useEffect(() => {
        map.flyTo(center, map.getZoom());
    }, [center, map]);
    return null;
};



export default MapAndProductView;
