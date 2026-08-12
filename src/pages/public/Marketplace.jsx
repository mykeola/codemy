import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { Loader } from 'lucide-react';

// Components
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import ProductListCard from '../../components/marketplace/ProductListCard';

const Marketplace = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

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
        <div className="font-sans text-slate-400 bg-slate-950 min-h-screen flex flex-col">
            <Navbar />

            <div className="flex-1 w-full max-w-7xl mx-auto px-6 py-32 relative">
                <div className="absolute top-0 w-full h-full -z-10 opacity-30 pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />
                </div>

                <div className="mb-12 relative z-10 text-center md:text-left">
                    <span className="inline-flex items-center px-4 py-1.5 bg-slate-900 border border-slate-800 text-emerald-400 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm mb-4">
                        Store
                    </span>
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
                        Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">Marketplace</span>
                    </h1>
                    <p className="text-slate-400 text-lg max-w-2xl">
                        Discover premium resources, templates, and guides crafted by expert instructors for your learning journey.
                    </p>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center h-64 relative z-10">
                        <Loader className="animate-spin text-emerald-400" size={40} />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
                        {products.map(product => (
                            <ProductListCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default Marketplace;