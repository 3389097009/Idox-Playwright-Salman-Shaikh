import { useEffect, useState } from "react";
import axios from "axios";

const FoodStore = () => {
    const [foods, setFoods] = useState([]);
    const [search, setSearch] = useState("");
    const [cart, setCart] = useState([]);

    useEffect(() => {
        fetchFoods();
    }, []);

    const fetchFoods = async () => {
        try {
            const res = await axios.get("https://dummyjson.com/recipes");

            // Add fake price to every recipe
            const updated = res.data.recipes.map((item) => ({
                ...item,
                price: Math.floor(Math.random() * 300) + 100,
            }));

            setFoods(updated);
        } catch (err) {
            console.log(err);
        }
    };

    const filteredFoods = foods.filter((food) =>
        food.name.toLowerCase().includes(search.toLowerCase())
    );

    const addToCart = (food) => {
        const exists = cart.find((item) => item.id === food.id);

        if (exists) {
            setCart(
                cart.map((item) =>
                    item.id === food.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );
        } else {
            setCart([...cart, { ...food, quantity: 1 }]);
        }
    };

    return (
        <div
            className="min-h-screen bg-slate-100 p-8"
            data-testid="food-page"
        >
            {/* Header */}

            <div className="flex justify-between items-center mb-10">
                <div className="flex items-center flex-shrink-0">
                    <img className="h-10 w-10 mr-2" src="https://www.idoxgroup.com/wp-content/uploads/2020/08/NewLogoDefault.png" alt="Logo" />

                </div>
                <h1
                    className="text-4xl font-bold text-indigo-700"
                    data-testid="page-heading"
                >
                    🍔 Order Your Food Now
                </h1>

                <div
                    className="bg-indigo-600 text-white px-5 py-2 rounded-xl"
                    data-testid="cart-count"
                >
                    Cart : {cart.length}
                </div>
            </div>

            {/* Search */}

            <input
                type="text"
                placeholder="Search food..."
                data-testid="search-input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-3/4 mb-8 p-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-400"
            />

            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">
                {/* Products */}

                <div className="lg:col-span-3">
                    <div className="grid lg:grid-cols-3 gap-6">
                        {filteredFoods.map((food) => (
                            <div
                                key={food.id}
                                data-testid={`food-card-${food.id}`}
                                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
                            >
                                <img
                                    src={food.image}
                                    alt={food.name}
                                    data-testid={`food-image-${food.id}`}
                                    className="w-full h-52 object-cover"
                                />

                                <div className="p-5">
                                    <h2
                                        className="text-xl font-semibold"
                                        data-testid={`food-name-${food.id}`}
                                    >
                                        {food.name}
                                    </h2>

                                    <p className="text-gray-500 mt-1">
                                        {food.cuisine}
                                    </p>

                                    <div className="flex justify-between mt-3 text-sm">
                                        <span>⭐ {food.rating}</span>
                                        <span>{food.difficulty}</span>
                                    </div>

                                    <div className="flex justify-between mt-4 items-center">
                                        <span
                                            className="text-2xl font-bold text-green-600"
                                            data-testid={`food-price-${food.id}`}
                                        >
                                            ₹{food.price}
                                        </span>

                                        <button
                                            data-testid={`add-cart-${food.id}`}
                                            onClick={() => addToCart(food)}
                                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* PART-2 WILL START HERE */};
                {/* Cart Sidebar */}

                <div
                    className="bg-white rounded-2xl shadow-lg p-6 h-fit fixed top-24 right-8"
                    data-testid="cart-sidebar"
                >
                    <h2 className="text-2xl text-black font-bold mb-5">
                        🛒 Your Cart
                    </h2>

                    {cart.length === 0 ? (
                        <div
                            className="text-center text-gray-500 py-10"
                            data-testid="empty-cart"
                        >
                            Your cart is empty.
                        </div>
                    ) : (
                        <>
                            <div className="space-y-4">
                                {cart.map((item) => (
                                    <div
                                        key={item.id}
                                        className="border rounded-xl p-3"
                                        data-testid={`cart-item-${item.id}`}
                                    >
                                        <div className="flex  justify-between">
                                            <div>
                                                <h3
                                                    className="font-semibold text-gray-500"
                                                    data-testid={`cart-name-${item.id}`}
                                                >
                                                    {item.name}
                                                </h3>

                                                <p
                                                    className="text-green-600 font-bold"
                                                    data-testid={`cart-price-${item.id}`}
                                                >
                                                    ₹{item.price}
                                                </p>
                                            </div>

                                            <button
                                                data-testid={`remove-${item.id}`}
                                                onClick={() =>
                                                    setCart(
                                                        cart.filter(
                                                            (product) => product.id !== item.id
                                                        )
                                                    )
                                                }
                                                className="text-red-600 hover:text-red-700"
                                            >
                                                Remove
                                            </button>
                                        </div>

                                        <div className="flex items-center gap-3 mt-4">
                                            <button
                                                data-testid={`decrease-${item.id}`}
                                                onClick={() => {
                                                    if (item.quantity === 1) {
                                                        setCart(
                                                            cart.filter(
                                                                (product) => product.id !== item.id
                                                            )
                                                        );
                                                    } else {
                                                        setCart(
                                                            cart.map((product) =>
                                                                product.id === item.id
                                                                    ? {
                                                                        ...product,
                                                                        quantity:
                                                                            product.quantity - 1,
                                                                    }
                                                                    : product
                                                            )
                                                        );
                                                    }
                                                }}
                                                className="bg-gray-200 w-8 h-8 rounded-full"
                                            >
                                                -
                                            </button>

                                            <span
                                                data-testid={`quantity-${item.id}`}
                                                className="font-bold text-gray-500"
                                            >
                                                {item.quantity}
                                            </span>

                                            <button
                                                data-testid={`increase-${item.id}`}
                                                onClick={() =>
                                                    setCart(
                                                        cart.map((product) =>
                                                            product.id === item.id
                                                                ? {
                                                                    ...product,
                                                                    quantity:
                                                                        product.quantity + 1,
                                                                }
                                                                : product
                                                        )
                                                    )
                                                }
                                                className="bg-indigo-600 text-white w-8 h-8 rounded-full"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Total */}

                            <div
                                className="mt-8 border-t pt-5"
                                data-testid="cart-total-section"
                            >
                                <div className="flex justify-between text-xl font-bold">
                                    <span className="text-gray-500">Total</span>

                                    <span data-testid="cart-total" className="text-gray-500">
                                        ₹
                                        {cart.reduce(
                                            (total, item) =>
                                                total + item.price * item.quantity,
                                            0
                                        )}
                                    </span>
                                </div>

                                <button
                                    data-testid="buy-now"
                                    onClick={() => alert("Order Placed Successfully! 🎉")}
                                    className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition"
                                >
                                    Buy Now
                                </button>

                                <button
                                    data-testid="clear-cart"
                                    onClick={() => setCart([])}
                                    className="w-full mt-3 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl transition"
                                >
                                    Clear Cart
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FoodStore;