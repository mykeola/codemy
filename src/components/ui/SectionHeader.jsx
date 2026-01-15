import { motion } from 'framer-motion';

const SectionHeader = ({ title, subtitle, align = 'center' }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}
        >
            <h6 className="text-emerald-600 font-semibold uppercase tracking-wider mb-2">
                {subtitle}
            </h6>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
                {title}
            </h2>
        </motion.div>
    );
};

export default SectionHeader;