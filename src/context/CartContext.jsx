import React, {createContext, useState, useContext, useEffect, useRef} from 'react'; // ✅ useRef

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const saveCartToServer = async (userId, cart) => {
        const token = localStorage.getItem("token");
        const userType = localStorage.getItem("userType");
        if (!token || userType !== "user") return; // <-- только для покупателя
        if (!userId || userId === "undefined") return;

        try {
            const res = await fetch(`http://localhost:8080/api/cart/${userId}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(cart),
            });
            if (res.status === 403) {
                console.warn("Forbidden: корзина недоступна для этой роли/пользователя");
                return;
            }
        } catch (e) {
            console.error("Error saving a cart:", e);
        }
    };

    const loadCartFromServer = async (userId) => {
        const token = localStorage.getItem("token");
        const userType = localStorage.getItem("userType");
        if (!token || userType !== "user") return; // <-- только для покупателя
        if (!userId || userId === "undefined") return;

        try {
            const res = await fetch(`http://localhost:8080/api/cart/${userId}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.ok) {
                const data = await res.json();
                setCart(data);
            } else if (res.status === 403) {
                console.warn("Forbidden: корзина недоступна для этой роли/пользователя");
            }
        } catch (e) {
            console.error("Error loading a cart:", e);
        }
    };

    useEffect(() => {
        const token = localStorage.getItem("token");
        const userType = localStorage.getItem("userType");
        const userId = localStorage.getItem("userId");
        if (token && userType === "user" && userId) {
            loadCartFromServer(userId);
        }
    }, []);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const userType = localStorage.getItem("userType");
        const userId = localStorage.getItem("userId");
        if (token && userType === "user" && userId) {
            saveCartToServer(userId, cart);
        }
    }, [cart]);

    const addToCart = (product) => setCart((prev) => [...prev, product]);
    const removeFromCart = (id) => setCart((prev) => prev.filter((item) => item.id !== id));
    const clearCart = () => setCart([]);

    return (
        <CartContext.Provider value={{ cart, setCart, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};
