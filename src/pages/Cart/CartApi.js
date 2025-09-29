const API_URL = "http://localhost:8080/api/cart";

export const getCartItems = async (userId) => {
    const token = localStorage.getItem("token");
    if (!userId || !token) throw new Error("Missing userId or token");

    const response = await fetch(`${API_URL}/${userId}`, {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    if (!response.ok) throw new Error("Error getting a cart");
    return await response.json();
};

export const addToCart = async (userId, productId, quantity) => {
    const token = localStorage.getItem("token");
    if (!userId || !token) throw new Error("Missing userId or token");

    const response = await fetch(`${API_URL}/add`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ userId, productId, quantity }),
    });

    if (!response.ok) throw new Error("Error adding an item");
};

export const removeFromCart = async (userId, productId) => {
    const token = localStorage.getItem("token");
    if (!userId || !token) throw new Error("Missing userId or token");

    const response = await fetch(`${API_URL}/remove`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ userId, productId, quantity: 0 }),
    });

    if (!response.ok) throw new Error("Error deleting an item");
};

export const clearCart = async (userId) => {
    const token = localStorage.getItem("token");
    if (!userId || !token) throw new Error("Missing userId or token");

    const response = await fetch(`${API_URL}/clear/${userId}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    if (!response.ok) throw new Error("Error clearing a cart");
};

export const placeOrder = async (userId) => {
    const token = localStorage.getItem("token");
    if (!userId || !token) throw new Error("Missing userId or token");

    const response = await fetch(`http://localhost:8080/api/orders/${userId}`, {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    if (!response.ok) throw new Error("Error making order");

    return await response.json();
};
