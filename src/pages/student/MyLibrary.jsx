import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { Download, FileText } from 'lucide-react';

const MyLibrary = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLibrary = async () => {
            try {
                const response = await api.get('/marketplace/my-library');
                setProducts(response.data.data);
            } catch (error) {
                console.error("Failed to load library");
            } finally {
                setLoading(false);
            }
        };
        fetchLibrary();
    }, []);

    // const handleDownload = (url) => {
    //     // In a real app, use a secure signed URL endpoint to hide the real path
    //     window.open(url, '_blank');
    // };

    // const handleDownload = async (productId, title) => {
    //     try {
    //         // 1. Request the download
    //         const response = await api.get(`/marketplace/generate-link/${productId}`);

    //         // 2. Check if it was actually a JSON response (External Link fallback)
    //         // Sometimes the backend might return JSON (like for seeded data) even if we asked for blob
    //         if (response.headers['content-type'].includes('application/json')) {
    //             // It's a JSON response (likely external link)
    //             // We need to parse the blob back to JSON to read it
    //             const text = await response.data.text();
    //             const json = JSON.parse(text);
    //             if (json.type === 'external') {
    //                 window.open(json.download_link, '_blank');
    //                 return;
    //             }
    //         }

    //         // 3. Trigger Browser Download for Blob (Real Files)
    //         const url = window.URL.createObjectURL(new Blob([response.data]));
    //         const link = document.createElement('a');
    //         link.href = url;
            
    //         // Set filename
    //         link.setAttribute('download', `${title}.pdf`); // You can make extension dynamic if needed
            
    //         document.body.appendChild(link);
    //         link.click();
            
    //         // Cleanup
    //         link.remove();
    //         window.URL.revokeObjectURL(url);

    //     } catch (error) {
    //         console.error("Download failed", error);
    //         alert("Could not download file. Please try again.");
    //     }
    // };

    const handleDownload = async (productId) => {
        try {
            // 1. Ask backend for the signed link using the ID
            const response = await api.get(`/marketplace/generate-link/${productId}`);
            
            // 2. If we get a link, open it immediately
            if (response.data.download_link) {
                window.location.href = response.data.download_link;
            }
        } catch (error) {
            console.error("Download failed", error);
            alert("Could not download file.");
        }
    };

    return (
        <div className="p-6 md:p-10 max-w-6xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-800 mb-6">My Digital Library</h1>

            {loading ? (
                <div>Loading...</div>
            ) : products.length === 0 ? (
                <div className="text-center py-10 bg-white rounded-xl border border-dashed">
                    <p className="text-slate-500">You haven't purchased any digital items yet.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map(item => (
                        <div key={item.id} className="bg-white rounded-xl border p-5 flex gap-4 hover:border-primary transition group">
                            <div className="w-20 h-24 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                                <FileText className="text-slate-400" />
                            </div>
                            <div className="flex flex-col justify-between flex-1">
                                <div>
                                    <h3 className="font-bold text-slate-800 line-clamp-2">{item.title}</h3>
                                    <p className="text-xs text-slate-500 mt-1">Purchased</p>
                                </div>
                                <button 
                                    onClick={() => handleDownload(item.id)}
                                    className="text-sm text-primary font-bold flex items-center gap-1 hover:underline mt-2"
                                >
                                    <Download size={16} /> Download
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyLibrary;