import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MapPicker from "./MapPicker";

export default function CompleteProfile() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const [form, setForm] = useState({
        farmName: "",
        phone: "",
        address: "",
    });
    const [coords, setCoords] = useState(null); // [lat,lng] | null
    const [missing, setMissing] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState("");

    // 1) Загружаем текущий профиль
    useEffect(() => {
        let ignore = false;
        (async () => {
            try {
                const res = await fetch("/api/farmer/profile", {
                    headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
                });
                if (!res.ok) throw new Error("Can't load the profile");
                const dto = await res.json();
                if (ignore) return;

                setForm({
                    farmName: dto.farmName ?? "",
                    phone: dto.phone ?? "",
                    address: dto.address ?? "",
                });

                // если бек присылает строку "lat,lng" — распарсим в [lat,lng]
                if (dto.location) {
                    const [lat, lng] = String(dto.location).split(",").map(Number);
                    if (!Number.isNaN(lat) && !Number.isNaN(lng)) setCoords([lat, lng]);
                }

                setMissing(dto.requiredFields ?? []);
            } catch (e) {
                setMsg(e.message);
            } finally {
                if (!ignore) setLoading(false);
            }
        })();
        return () => { ignore = true; };
    }, [token]);

    const onChange = (e) => {
        const { name, value } = e.target;
        setForm((f) => ({ ...f, [name]: value }));
    };

    // 2) Сохраняем профиль
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!coords) { setMsg("Please set the location on the map."); return; }

        setSaving(true);
        setMsg("");

        // отправляем в формате "lat,lng" (или поменяй ниже на { latitude, longitude } если так в DTO)
        const payload = {
            farmName: form.farmName,
            phone: form.phone,
            address: form.address,
            location: `${coords[0]},${coords[1]}`,
        };

        try {
            const res = await fetch("/api/farmer/profile", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(payload),
            });
            const dto = await res.json();
            if (!res.ok) throw new Error(dto?.error || "Save error");

            setMissing(dto.requiredFields ?? []);
            if (dto.profileCompleted) {
                setMsg("Profile saved. You can add products now.");
                setTimeout(() => navigate("/dashboard"), 400);
            } else {
                setMsg("Saved. Missing required fields: " + (dto.requiredFields || []).join(", "));
            }
        } catch (e) {
            setMsg(e.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-4">Loading…</div>;

    return (
        <div className="max-w-xl mx-auto p-4">
            <h1 className="text-xl font-semibold mb-3">Farmer's profile</h1>

            {missing.length > 0 && (
                <div className="mb-3 p-2 bg-yellow-100 text-yellow-800 rounded">
                    Please complete: {missing.join(", ")}
                </div>
            )}
            {msg && (
                <div className="mb-3 p-2 bg-blue-100 text-blue-800 rounded">{msg}</div>
            )}

            <form onSubmit={handleSubmit} className="grid gap-3">
                <input
                    name="farmName"
                    placeholder="Farm name*"
                    value={form.farmName}
                    onChange={onChange}
                    required
                    className="border rounded p-2"
                />
                <input
                    name="phone"
                    placeholder="Phone*"
                    value={form.phone}
                    onChange={onChange}
                    required
                    className="border rounded p-2"
                />
                <input
                    name="address"
                    placeholder="Address*"
                    value={form.address}
                    onChange={onChange}
                    required
                    className="border rounded p-2"
                />

                <label className="grid gap-1">
                    <span>Location* (pin on map)</span>
                    <MapPicker value={coords} onChange={setCoords} />
                </label>

                <div className="flex gap-2">
                    <button
                        type="submit"
                        disabled={saving || !coords}
                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 disabled:opacity-60"
                    >
                        {saving ? "Saving…" : "Save"}
                    </button>
                    <button
                        type="button"
                        className="px-3 py-1 border rounded"
                        onClick={() => navigate(-1)}
                    >
                        Back
                    </button>
                </div>
            </form>
        </div>
    );
}
