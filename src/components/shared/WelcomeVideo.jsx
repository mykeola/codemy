import React, { useState } from 'react';
import { Play, X, CircleHelp, Info } from 'lucide-react';

const WelcomeVideo = ({ title, videoUrl, subtitle }) => {
    const [isOpen, setIsOpen] = useState(false);

    if (!videoUrl) return null;

    // Helper to convert YouTube URL to Embed URL
    const getEmbedUrl = (url) => {
        if (!url) return '';
        let videoId = '';
        if (url.includes('youtube.com/watch?v=')) {
            videoId = url.split('v=')[1].split('&')[0];
        } else if (url.includes('youtu.be/')) {
            videoId = url.split('youtu.be/')[1].split('?')[0];
        } else if (url.includes('vimeo.com/')) {
            videoId = url.split('vimeo.com/')[1].split('?')[0];
            return `https://player.vimeo.com/video/${videoId}`;
        }
        
        if (videoId) return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
        return url; // Fallback to raw URL
    };

    const embedUrl = getEmbedUrl(videoUrl);

    return (
        <>
            <div className="bg-gradient-to-r from-violet-600 to-indigo-700 rounded-2xl p-6 mb-8 text-white relative overflow-hidden shadow-xl shadow-violet-200 group">
                {/* Decorative background circle */}
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
                
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
                    <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="p-1.5 bg-white/20 rounded-lg backdrop-blur-sm">
                                <CircleHelp size={18} className="text-white" />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-violet-200">Introductory Guide</span>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-black tracking-tight">{title || 'Getting Started'}</h2>
                        <p className="text-violet-100 text-sm md:text-base opacity-90 max-w-xl font-medium leading-relaxed">
                            {subtitle || "Watch this quick 2-minute video to learn how to make the most of our platform's powerful features."}
                        </p>
                    </div>

                    <button 
                        onClick={() => setIsOpen(true)}
                        className="flex items-center gap-3 bg-white text-violet-700 px-8 py-4 rounded-2xl font-black text-sm hover:bg-violet-50 transition-all hover:scale-105 shadow-xl shadow-indigo-900/20 group"
                    >
                        <div className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center group-hover:bg-violet-200 transition-colors">
                            <Play size={16} fill="currentColor" className="ml-0.5" />
                        </div>
                        Watch Intro Video
                    </button>
                </div>
            </div>

            {/* Video Modal Overlay */}
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-slate-950/80 backdrop-blur-md">
                    <div className="relative w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                        {/* Close Button */}
                        <button 
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-colors"
                        >
                            <X size={24} />
                        </button>

                        {/* Iframe */}
                        <iframe 
                            src={embedUrl}
                            className="w-full h-full border-0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowFullScreen
                            title="Intro Video"
                        ></iframe>
                    </div>
                </div>
            )}
        </>
    );
};

export default WelcomeVideo;
