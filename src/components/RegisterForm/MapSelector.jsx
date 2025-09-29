import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap  } from "react-leaflet";
import L from 'leaflet';
import { useEffect, useState } from "react";

function MapClickHandler({ setLocation, setPosition }) {
    useMapEvents({
        click(e) {
            const { lat, lng } = e.latlng;
            setPosition([lat, lng]);
            setLocation(`${lat},${lng}`);
        }
    });
    return null;
}

function MapSelector({ setLocation }) {
    const [position, setPosition] = useState([31.0461, 34.8516]); // default — Israel

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    setPosition([latitude, longitude]);
                    setLocation(`${latitude},${longitude}`);
                },
                (error) => {
                    console.error("Geolocation error:", error);
                }
            );
        } else {
            console.warn("Geolocation not supported");
        }
    }, []);

    function RecenterMap({ position }) {
        const map = useMap();
        useEffect(() => {
            if (position) {
                map.setView(position, map.getZoom());
            }
        }, [position, map]);

        return null;
    }



    return (
        <MapContainer
            center={position}
            zoom={13}
            style={{ height: "400px", width: "100%" }}
        >
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapClickHandler setLocation={setLocation} setPosition={setPosition} />
            <RecenterMap position={position} />
            <Marker
                draggable
                position={position}
                eventHandlers={{
                    dragend: (e) => {
                        const { lat, lng } = e.target.getLatLng();
                        setPosition([lat, lng]);
                        setLocation(`${lat},${lng}`);
                    }
                }}
            />
        </MapContainer>
    );
}

export default MapSelector;
