import { useEffect, useState } from "react";

import {
    getCartItems,
    addToCart,
    removeFromCart,
    clearCart,
    placeOrder
} from "./cartApi";



const CartPage = ({ userId }) => {
    const [items, setItems] = useState([]);
    const [total, setTotal] = useState(0);
    const [message, setMessage] = useState("");
    console.log("userId:", userId);

    useEffect(() => {
        loadCart();
    }, []);

    const handleAdd = async (productId, quantityChange) => {
        try {
            await addToCart(userId, productId, quantityChange);
            loadCart();
        } catch (error) {
            console.error("Ошибка при обновлении количества", error);
        }
    };



    const loadCart = async () => {
        try {
            const data = await getCartItems(userId);
            setItems(data);
            // Пример: если в каждом item есть item.price
            const total = data.reduce((sum, item) => sum + item.quantity * (item.product?.price || 0), 0);
            setTotal(total);
        } catch (error) {
            console.error("Error downloading cart", error);
        }
    };

    const handleRemove = async (productId) => {
        try {
            await removeFromCart(userId, productId);
            loadCart();
        } catch (error) {
            console.error("Error deleting item", error);
        }
    };

    const handleCheckout = async () => {
        try {
            await placeOrder(userId);
            setItems([]);
            setTotal(0);
            setMessage("Спасибо за заказ!");
        } catch (error) {
            console.error("Ошибка при оформлении заказа", error);
            setMessage("Ошибка оформления. Попробуйте позже.");
        }

        window.scrollTo({ top: 0, behavior: "smooth" });

    };



    const handleClear = async () => {
        try {
            await clearCart(userId);
            setItems([]);
            setTotal(0);
        } catch (error) {
            console.error("Error clearing cart", error);
        }
    };

    return (
        <div className="p-6 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Корзина</h2>

            {items.length === 0 ? (
                <p className="text-gray-500 text-lg">Корзина пуста</p>
            ) : (
                <div className="space-y-4">
                    {items.map((item) => (
                        <div
                            key={item.id}
                            className="border rounded p-4 shadow flex justify-between items-center bg-white"
                        >
                            <div>
                                <h3 className="text-xl font-semibold">
                                    {item.product?.title || `Продукт #${item.productId}`}
                                </h3>
                                <p className="text-gray-600 text-sm">
                                    Цена: {item.product?.price || 0} ₪
                                </p>
                                <div className="flex items-center gap-2 mt-2">
                                    <button
                                        onClick={() =>
                                            item.quantity > 1
                                                ? handleAdd(item.productId, -1)
                                                : handleRemove(item.productId)
                                        }
                                        className="px-2 py-1 bg-gray-200 rounded"
                                    >
                                        −
                                    </button>
                                    <span className="px-2">{item.quantity}</span>
                                    <button
                                        onClick={() => handleAdd(item.productId, 1)}
                                        className="px-2 py-1 bg-gray-200 rounded"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                            <button
                                className="text-red-600 hover:underline"
                                onClick={() => handleRemove(item.productId)}
                            >
                                Удалить
                            </button>
                        </div>
                    ))}


                    <hr className="my-4" />
                    <div className="flex justify-between items-center text-xl font-semibold">
                        <span>Итого:</span>
                        <span>{total} ₪</span>
                    </div>

                    <button
                        onClick={handleCheckout}
                        className="mt-4 bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition"
                    >
                        Оформить заказ
                    </button>
                    {message && <p className="mt-4 text-lg text-center text-blue-600">{message}</p>}


                    <button
                        onClick={handleClear}
                        className="mt-4 bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700 transition"
                    >
                        Очистить корзину
                    </button>
                </div>
            )}
        </div>
    );
};

export default CartPage;
