// import { createContext, useState, useContext, useEffect } from 'react';
// import api from '../api/axios'; // <--- Import your API helper
// import { useAuth } from './AuthContext'; // <--- 1. Import Auth to get current user

// const CartContext = createContext();

// export const CartProvider = ({ children }) => {

//     const { user } = useAuth();
//     const getCartKey = () => user ? `cart_user_${user.id}` : `cart_guest`;

//     // 1. Initial Load from LocalStorage
//     const [cartItems, setCartItems] = useState(() => {
//         const saved = localStorage.getItem('cart');
//         return saved ? JSON.parse(saved) : [];
//     });

//     const [isCartOpen, setIsCartOpen] = useState(false);

//     // 2. SYNC WITH DATABASE ON MOUNT
//     useEffect(() => {
//         const syncCartWithBackend = async () => {
//             // If cart is empty, nothing to validate
//             if (cartItems.length === 0) return;

//             try {
//                 // Extract just the IDs
//                 const productIds = cartItems.map(item => item.id);

//                 // Ask Backend to validate these IDs
//                 const response = await api.post('/marketplace/cart/validate', { 
//                     ids: productIds 
//                 });

//                 // The backend returns only valid products with fresh prices
//                 // This automatically removes deleted products because they won't be in the response
//                 setCartItems(response.data.data);
                
//             } catch (error) {
//                 console.error("Failed to sync cart:", error);
//                 // Optional: If sync fails completely (network error), maybe keep the local version 
//                 // or clear it if you want to be strict.
//             }
//         };

//         syncCartWithBackend();
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, []); // Empty dependency array = runs once on page load/refresh

//     // 3. Save to localStorage whenever cart changes (Persistence)
//     useEffect(() => {
//         localStorage.setItem('cart', JSON.stringify(cartItems));
//     }, [cartItems]);

//     const addToCart = (product) => {
//         if (!cartItems.find(item => item.id === product.id)) {
//             setCartItems([...cartItems, product]);
//             setIsCartOpen(true);
//         }
//     };

//     const removeFromCart = (productId) => {
//         setCartItems(cartItems.filter(item => item.id !== productId));
//     };

//     const clearCart = () => {
//         setCartItems([]);
//     };

//     const cartTotal = cartItems.reduce((total, item) => total + parseFloat(item.price), 0);

//     return (
//         <CartContext.Provider value={{ 
//             cartItems, 
//             addToCart, 
//             removeFromCart, 
//             clearCart, 
//             cartTotal,
//             isCartOpen,
//             setIsCartOpen
//         }}>
//             {children}
//         </CartContext.Provider>
//     );
// };

// export const useCart = () => useContext(CartContext);

import { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext'; // <--- 1. Import Auth to get current user
import api from '../api/axios'; // Import API for the validation logic we added in step 2

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const { user } = useAuth(); // <--- 2. Get the user

    // Helper: Determine the Storage Key based on who is logged in
    const getCartKey = () => user ? `cart_user_${user.id}` : `cart_guest`;

    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    // --- 3. LOAD CART ON USER CHANGE ---
    useEffect(() => {
        const loadCart = async () => {
            const key = getCartKey();
            const saved = localStorage.getItem(key);
            const savedTime = localStorage.getItem(`${key}_timestamp`);
            let items = saved ? JSON.parse(saved) : [];

            // 🕒 3-Day Expiration Check
            if (savedTime && items.length > 0) {
                const now = new Date().getTime();
                const threeDays = 3 * 24 * 60 * 60 * 1000;
                if (now - parseInt(savedTime) > threeDays) {
                    console.log("Cart expired after 3 days. Clearing...");
                    items = [];
                    localStorage.removeItem(key);
                    localStorage.removeItem(`${key}_timestamp`);
                }
            }

            if (items.length > 0) {
                try {
                    const productIds = items.map(item => item.id);
                    const response = await api.post('/marketplace/cart/validate', { ids: productIds });
                    items = response.data.data;
                } catch (error) {
                    console.error("Cart validation error", error);
                }
            }

            setCartItems(items);
        };

        loadCart();
    }, [user]);

    // --- 4. SAVE CART ON CHANGE ---
    useEffect(() => {
        const key = getCartKey();
        localStorage.setItem(key, JSON.stringify(cartItems));
        
        // Update timestamp only if cart is not empty
        if (cartItems.length > 0) {
            localStorage.setItem(`${key}_timestamp`, new Date().getTime().toString());
        } else {
            localStorage.removeItem(`${key}_timestamp`);
        }
    }, [cartItems, user]);

    const addToCart = (product) => {
        if (!cartItems.find(item => item.id === product.id)) {
            setCartItems([...cartItems, product]);
            setIsCartOpen(true);
        } else {
            // Already in cart, just open it
            setIsCartOpen(true);
        }
    };

    const removeFromCart = (productId) => {
        setCartItems(cartItems.filter(item => item.id !== productId));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const cartTotal = cartItems.reduce((total, item) => total + parseFloat(item.price), 0);

    return (
        <CartContext.Provider value={{ 
            cartItems, 
            addToCart, 
            removeFromCart, 
            clearCart, 
            cartTotal,
            isCartOpen,
            setIsCartOpen
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);