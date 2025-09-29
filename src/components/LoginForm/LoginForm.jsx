import React, { useState } from "react";
import "../AuthToggle/FormWrapper.css";
import { useNavigate } from "react-router-dom";
import { FaUser, FaTractor } from "react-icons/fa";

const LoginForm = ({ onToggle }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [isFarmer, setIsFarmer] = useState(false);
    const [loading, setLoading] = useState(false); // ✅ защита от повторной отправки

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;        // ✅ антидубль
        setLoading(true);
        setMessage("");

        // ✅ подчищаем ввод (часто спасает от "неверный пароль")
        const payload = {
            email: email.trim(),
            password: password.trim(),
        };

        const endpoint = isFarmer
            ? "http://localhost:8080/api/auth/farmer/login"
            : "http://localhost:8080/api/auth/user/login";

        try {
            const res = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload), // ✅ гарантированно {email,password}
            });

            // читаем тело даже при ошибке
            const text = await res.text();
            let data;
            try { data = text ? JSON.parse(text) : {}; } catch { data = {}; }

            if (!res.ok) {
                const msg =
                    data?.message ||
                    (res.status === 401 ? "Неверный логин или пароль" : `Ошибка входа (${res.status})`);
                throw new Error(msg);
            }

            // ✅ роль только из бэка (не из переключателя)
            const roleFromBackend = String(data.role || "").toUpperCase();
            const userType = roleFromBackend === "FARMER" ? "farmer" : "user";

            // (опционально) предупреждаем, если юзер выбрал не тот тумблер
            if ((isFarmer && userType === "user") || (!isFarmer && userType === "farmer")) {
                console.warn("Переключатель не совпал с реальной ролью. Использую роль из бэка:", userType);
            }

            // ✅ чистим и кладём свежие значения
            localStorage.clear();
            localStorage.setItem("token", data.token);
            localStorage.setItem("role", roleFromBackend);
            localStorage.setItem("userType", userType);
            localStorage.setItem("username", data.username || data.email || "");

            // ✅ подстрахуем разные названия id
            const resolvedId = data.id ?? data.userId ?? data.farmerId;
            if (resolvedId != null) localStorage.setItem("userId", String(resolvedId));

            setMessage(`Hello, ${data.username || data.email || "User"}`);

            // ✅ Навигация одна и та же — Dashboard сам прочитает userType
            navigate("/dashboard");
        } catch (err) {
            setMessage(`Something went wrong: ${err.message}`);
        } finally {
            setLoading(false); // ✅ снимаем блокировку кнопки
        }
    };

    return (
        <div className="form-wrapper">
            <h2>Choose a sign-in method</h2>

            <input
                id="toggle-login"
                className="toggleCheckbox"
                type="checkbox"
                checked={isFarmer}
                onChange={(e) => setIsFarmer(e.target.checked)}
            />

            <label htmlFor="toggle-login" className="toggleContainer">
                <div className="flex items-center justify-center gap-2">
                    <FaUser />
                    <span>Customer</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                    <FaTractor />
                    <span>Farmer</span>
                </div>
            </label>

            <form onSubmit={handleSubmit} autoComplete="off">
                {/* ловушки для автозаполнения */}
                <input type="text" name="fakeuser" style={{ display: "none" }} />
                <input type="password" name="fakepass" style={{ display: "none" }} />

                <input
                    type="email"
                    name="login_email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="new-email"
                />

                <input
                    type="password"
                    name="login_password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="new-password"
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Signing in..." : "Login"}
                </button>

                <p>{message}</p>

                <p style={{ color: "white" }}>
                    Don't have an account?{" "}
                    <span onClick={onToggle} style={{ cursor: "pointer", color: "blue" }}>
            Sign up
          </span>
                </p>
            </form>
        </div>
    );
};

export default LoginForm;
