import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";

// те же иконки, что в MapAndProductView
const markerIcon = new L.Icon({
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

function ClickCatcher({ onPick }) {
    useMapEvents({
        click(e) {
            onPick([e.latlng.lat, e.latlng.lng]);
        },
    });
    return null;
}

export default function MapPicker({ value, onChange, height = 320 }) {
    // value: [lat,lng] | null
    const [center, setCenter] = useState(value || [31.8948, 34.8093]); // Rehovot как дефолт
    const [pin, setPin] = useState(value);

    // если value прилетит позже — подхватим
    useEffect(() => {
        if (value) {
            setCenter(value);
            setPin(value);
        }
    }, [value]);

    // можно подсетапить центр по текущей геолокации
    useEffect(() => {
        if (!value && navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => setCenter([pos.coords.latitude, pos.coords.longitude]),
                () => {}
            );
        }
    }, [value]);

    const handlePick = (latlng) => {
        setPin(latlng);
        onChange(latlng);
    };

    return (
        <div className="space-y-2">
            <div className="text-sm text-gray-600">Click the map to set a pin.</div>
            <MapContainer center={center} zoom={12} style={{ height, width: "100%" }}>
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution="&copy; OpenStreetMap contributors"
                />
                <ClickCatcher onPick={handlePick} />
                {pin && <Marker position={pin} icon={markerIcon} />}
            </MapContainer>
            {pin && (
                <div className="text-sm">Selected: {pin[0].toFixed(5)}, {pin[1].toFixed(5)}</div>
            )}
        </div>
    );
}
