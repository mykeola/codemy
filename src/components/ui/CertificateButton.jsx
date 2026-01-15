import { useState } from 'react';
import { Download, Loader, Lock } from 'lucide-react';
import api from '../../api/axios';

export default function CertificateButton({ 
    courseId, 
    courseSlug, 
    progress, 
    onPaymentRequired, // Callback if user needs to pay (402 error)
    className 
}) {
    const [loading, setLoading] = useState(false);

    const handleDownload = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (progress < 100) {
            alert("You must complete 100% of the course to download the certificate.");
            return;
        }

        setLoading(true);

        try {
            // 1. Request the PDF blob
            const response = await api.get(`/student/courses/${courseId}/certificate`, {
                responseType: 'blob',
            });

            // 2. Check if valid PDF
            if (response.headers['content-type'] === 'application/pdf') {
                // Create a temporary link to trigger download
                const url = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
                const link = document.createElement('a');
                link.href = url;
                
                // Try to get filename from headers or fallback
                let fileName = `Certificate-${courseSlug || 'Completion'}.pdf`;
                const contentDisposition = response.headers['content-disposition'];
                if (contentDisposition) {
                    const matches = /filename="([^"]*)"/.exec(contentDisposition);
                    if (matches != null && matches[1]) fileName = matches[1];
                }

                link.setAttribute('download', fileName);
                document.body.appendChild(link);
                link.click();
                link.remove();
                window.URL.revokeObjectURL(url);
            } else {
                alert('Download failed: Server returned an invalid file format.');
            }

        } catch (error) {
            const errorResponse = error.response;

            // 3. Handle Errors (JSON inside Blob)
            if (errorResponse && errorResponse.data instanceof Blob) {
                const reader = new FileReader();
                reader.onload = function() {
                    try {
                        const errorJson = JSON.parse(reader.result);
                        
                        // Handle "Payment Required" for retries
                        if (errorResponse.status === 402 && errorJson.action_required === 'payment') {
                            if (onPaymentRequired) {
                                onPaymentRequired({
                                    cost: errorJson.cost || 1000,
                                    courseId: courseId,
                                    message: errorJson.message
                                });
                            } else {
                                alert(errorJson.message || "You need to pay for more certificate attempts.");
                            }
                        } else {
                            alert(errorJson.message || "Download failed.");
                        }
                    } catch (e) {
                        alert("An unknown error occurred.");
                    }
                };
                reader.readAsText(errorResponse.data);
            } else {
                console.error(error);
                alert("Network error or server unreachable.");
            }
        } finally {
            setLoading(false);
        }
    };

    // --- RENDER LOGIC ---

    // 1. If not complete, show locked state or disabled button
    if (progress < 100) {
        return (
            <button 
                disabled 
                className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-bold text-sm bg-slate-100 text-slate-400 cursor-not-allowed ${className}`}
                title="Complete all lessons to unlock"
            >
                <Lock size={16} /> Certificate Locked
            </button>
        );
    }

    // 2. If complete, show download button
    return (
        <button 
            onClick={handleDownload}
            disabled={loading}
            className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition shadow-md text-white ${
                loading ? 'bg-emerald-400 cursor-wait' : 'bg-emerald-600 hover:bg-emerald-700'
            } ${className}`}
        >
            {loading ? <Loader size={18} className="animate-spin" /> : <Download size={18} />}
            {loading ? 'Generating...' : 'Download Certificate'}
        </button>
    );
}