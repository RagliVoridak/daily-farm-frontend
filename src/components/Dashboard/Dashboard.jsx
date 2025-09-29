import React, { useEffect, useState } from "react";
import FarmerPanel from "./FarmerPanel";
import MapAndProductView from "../../pages/Products/MapAndProductView";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const [role, setRole] = useState(null);      // "farmer" | "user" | null
    const [userName, setUserName] = useState("");
    const [needsProfile, setNeedsProfile] = useState(false); // <— НОВОЕ
    const [error, setError] = useState(null);                // <— НОВОЕ
    const navigate = useNavigate();

    // 1) Роль из localStorage
    useEffect(() => {
        const savedRole = (localStorage.getItem("userType") || "").toLowerCase();
        if (!savedRole) {
            navigate("/");
        } else {
            setRole(savedRole); // "user" | "farmer"
        }
    }, [navigate]);

    // 2) Тянем профиль по роли
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/");
            return;
        }
        if (!role) return;

        let cancelled = false;

        const fetchFarmerProfile = async () => {
            try {
                const res = await fetch("http://localhost:8080/api/farmer/profile", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (cancelled) return false;

                if (res.ok) {
                    const data = await res.json();
                    if (cancelled) return false;

                    setUserName(data.farmName || "Farmer");

                    const isIncomplete =
                        !data.farmName?.trim() ||
                        !data.phone?.trim() ||
                        !data.address ||
                        !data.location;

                    setNeedsProfile(isIncomplete);  // <— БОЛЬШЕ НЕ navigate("/complete-profile")
                    return true;
                }

                if (res.status === 401) navigate("/");
                if (res.status === 403) console.warn("403 on /api/farmer/profile — проверь роли токена/бэк");
                setError(`Farmer profile request failed: ${res.status}`);
                return false;
            } catch (e) {
                if (!cancelled) setError(String(e));
                return false;
            }
        };

        const fetchUserProfile = async () => {
            try {
                const res = await fetch("http://localhost:8080/api/auth/user/profile", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (cancelled) return false;

                if (res.ok) {
                    const data = await res.json();
                    if (cancelled) return false;

                    setUserName(data.name || data.username || data.email || "Customer");
                    return true;
                }

                if (res.status === 401) navigate("/");
                if (res.status === 403) console.warn("403 on /api/auth/user/profile — проверь роли токена/бэк");
                setError(`User profile request failed: ${res.status}`);
                return false;
            } catch (e) {
                if (!cancelled) setError(String(e));
                return false;
            }
        };

        const run = async () => {
            console.log("Dashboard role:", role);

            if (role === "user") {
                const ok = await fetchUserProfile();
                if (!ok) {
                    const ok2 = await fetchFarmerProfile();
                    if (ok2) {
                        localStorage.setItem("userType", "farmer");
                        setRole("farmer");
                    }
                }
            }

            if (role === "farmer") {
                const ok = await fetchFarmerProfile();
                if (!ok) {
                    const ok2 = await fetchUserProfile();
                    if (ok2) {
                        localStorage.setItem("userType", "user");
                        setRole("user");
                    }
                }
            }
        };

        run();

        return () => { cancelled = true; };
    }, [role, navigate]);

    return (
        <div className="min-h-screen bg-white">
            <div className="p-4">
                {/* Общая полоса ошибок, чтобы не «молчать» */}
                {error && (
                    <div className="mb-3 rounded-xl border border-red-300 p-3 text-red-700">
                        {error}
                    </div>
                )}

                {role === "farmer" && (
                    <>
                        {/* Баннер-заглушка, если профиль неполный */}
                        {needsProfile && (
                            <div className="mb-4 rounded-xl border border-amber-300 bg-amber-50 p-3">
                                <p className="font-medium">
                                    Пожалуйста, заполните профиль фермера: имя фермы, телефон, адрес и локация.
                                </p>
                                {/* Если у тебя есть страница/модал редактирования профиля —
                    повесь сюда кнопку. Пока можно привести на существующий раздел FarmerPanel. */}
                                {/* <button className="mt-2 rounded-xl border px-3 py-2" onClick={() => navigate("/farmer/profile")}>
                  Открыть профиль
                </button> */}
                            </div>
                        )}
                        <FarmerPanel />
                    </>
                )}

                {role === "user" && (
                    <>
                        <h1 className="text-2xl font-bold text-center mt-4">
                            Welcome, {userName}!
                        </h1>
                        <MapAndProductView />
                    </>
                )}

                {!role && <p>Loading...</p>}
            </div>
        </div>
    );
};

export default Dashboard;
