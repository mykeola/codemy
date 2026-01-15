import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { Loader } from 'lucide-react';

// Components
import Navbar from '../../components/layout/Navbar'; // <--- Import Global Navbar
import CartDrawer from '../../components/marketplace/CartDrawer';
import ProductListCard from '../../components/marketplace/ProductListCard';

const Marketplace = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Note: We don't need useCart() here anymore because:
    // 1. The Navbar handles the Cart Button/Badge.
    // 2. The ProductListCard handles the "Add to Cart" logic.
    // 3. The CartDrawer handles the checkout state.

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await api.get('/marketplace/products');
                setProducts(response.data.data);
            } catch (error) {
                console.error("Failed to load products");
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    return (
        <div className="min-h-screen bg-slate-50">
            {/* 1. Global Navbar */}
            <Navbar />

            {/* 2. Main Content Wrapper */}
            {/* Added 'pt-24' to push content down below the fixed navbar */}
            <div className="max-w-7xl mx-auto p-6 md:p-10 pt-24">
                
                {/* Page Title */}
                <div className="mb-8">
                    <br />
                    <br />
                    <br />
                    <h1 className="text-3xl font-bold text-slate-800">Marketplace</h1>
                    <p className="text-slate-500 mt-2">Premium resources, templates, and guides for your learning journey.</p>
                </div>

                {/* Product Grid */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader className="animate-spin text-primary" size={40} />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {products.map(product => (
                            <ProductListCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </div>
            
            {/* 3. The Slide-over Cart */}
            {/* It listens to the Context state, so it will open when Navbar icon is clicked */}
            <CartDrawer />
        </div>
    );
};

export default Marketplace;