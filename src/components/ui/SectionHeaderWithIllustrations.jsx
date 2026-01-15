import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Video } from 'lucide-react';
import { Link } from 'react-router-dom';

const SectionHeaderWithIllustrations = ({
    subtitle = "100% SATISFACTION GUARANTEE",
    titlePart1 = "Learn Product Design",
    titlePart2 = "in 16 weeks",
    description = "Discover a world of knowledge and opportunities with our online education platform pursue a new career.",
    primaryBtnText = "Explore Courses",
    primaryBtnLink = "/courses",
    secondaryBtnText = "Watch Now",
    images = [
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", // Top Left
        "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", // Top Right
        "https://images.unsplash.com/photo-1517245386877-9c11d9c5e33e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", // Bottom Left
        "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", // Bottom Right
    ]
}) => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

    return (
        <section className="py-20 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4">
                <motion.div 
                    className="grid lg:grid-cols-2 gap-12 items-center"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {/* --- Left Column: Text & Buttons --- */}
                    <div className="text-left">
                        <motion.h3 variants={itemVariants} className="text-secondary font-bold uppercase tracking-wider mb-4">
                            {subtitle}
                        </motion.h3>
                        <motion.h1 variants={itemVariants} className="text-4xl lg:text-6xl font-bold text-dark leading-tight mb-6">
                            {titlePart1} <br />
                            <span className="text-primary">{titlePart2}</span>
                        </motion.h1>
                        <motion.p variants={itemVariants} className="text-lg text-slate-500 mb-8 max-w-lg">
                            {description}
                        </motion.p>
                        
                        <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-6">
                            <Link 
                                to={primaryBtnLink} 
                                className="flex items-center space-x-2 bg-primary text-white px-8 py-3.5 rounded-md font-bold hover:bg-violet-700 transition shadow-lg shadow-violet-200"
                            >
                                <span>{primaryBtnText}</span>
                                <ArrowRight size={20} />
                            </Link>
                            <button className="flex items-center space-x-3 group">
                                <div className="w-12 h-12 bg-violet-100 text-primary rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                                    <Video size={24} fill="currentColor" />
                                </div>
                                <span className="font-bold text-slate-600 group-hover:text-primary transition-colors">
                                    {secondaryBtnText}
                                </span>
                            </button>
                        </motion.div>
                    </div>

                    {/* --- Right Column: Illustration --- */}
                    <motion.div variants={itemVariants} className="relative hidden lg:block">
                        <div className="relative w-full max-w-lg mx-auto h-[500px]">
                            
                            {/* Decorative Shapes */}
                            {/* Top Left Purple Circle */}
                            <div className="absolute top-10 -left-12 w-24 h-24 bg-purple-400 rounded-full z-0"></div>
                            {/* Bottom Left Yellow Circle */}
                            <div className="absolute bottom-10 -left-16 w-32 h-32 bg-secondary rounded-full z-0"></div>
                            {/* Top Right Light Purple Square */}
                            <div className="absolute top-0 -right-8 w-28 h-28 bg-violet-200 rounded-3xl rotate-12 z-0"></div>
                            {/* Bottom Right Small Purple Square */}
                            <div className="absolute bottom-20 -right-6 w-12 h-12 bg-violet-300 rounded-lg rotate-45 z-0"></div>
                            {/* Bottom Center Small Purple Circle */}
                            <div className="absolute -bottom-4 left-1/2 w-8 h-8 bg-purple-300 rounded-full z-0"></div>

                            {/* Image Grid */}
                            <div className="grid grid-cols-2 gap-6 relative z-10 p-6">
                                <img 
                                    src={images[0]} 
                                    alt="Student 1" 
                                    className="w-full h-48 object-cover rounded-full rounded-tl-none shadow-lg"
                                />
                                <img 
                                    src={images[1]} 
                                    alt="Student 2" 
                                    className="w-full h-48 object-cover rounded-full rounded-tr-none shadow-lg mt-12"
                                />
                                <img 
                                    src={images[2]} 
                                    alt="Student 3" 
                                    className="w-full h-48 object-cover rounded-full rounded-bl-none shadow-lg -mt-12"
                                />
                                <img 
                                    src={images[3]} 
                                    alt="Student 4" 
                                    className="w-full h-48 object-cover rounded-full rounded-br-none shadow-lg"
                                />
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default SectionHeaderWithIllustrations;