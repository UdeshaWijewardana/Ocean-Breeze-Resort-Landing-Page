import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { staysData } from '../../data';
import { Users, Maximize, ArrowRight } from 'lucide-react';

const Stays = () => {
    const [filter, setFilter] = useState('All');

    const categories = ['All', ...new Set(staysData.map(item => item.category))];

    const filteredStays = filter === 'All'
        ? staysData
        : staysData.filter(item => item.category === filter);

    return (
        <section id="stays" className="py-24 bg-lake-navy text-white relative z-10">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div className="max-w-xl">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-4xl md:text-5xl font-serif text-white mb-6"
                        >
                            Accommodation & Spaces
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-slate-300 text-lg"
                        >
                            Discover our elegantly designed rooms, family villas, and expansive event venues tailored for every occasion.
                        </motion.p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex flex-wrap gap-2 justify-start md:justify-end"
                    >
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${filter === cat
                                        ? 'bg-gold text-lake-navy shadow-md'
                                        : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </motion.div>
                </div>

                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence>
                        {filteredStays.map((stay) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                                key={stay.id}
                                className="group cursor-pointer rounded-2xl overflow-hidden bg-white/5 border border-white/10 relative"
                            >
                                <div className="relative aspect-[4/3] overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-t from-lake-navy via-lake-navy/20 to-transparent z-10 opacity-80" />
                                    <img
                                        src={stay.image}
                                        alt={stay.name}
                                        loading="lazy"
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                                    />
                                    <div className="absolute top-4 left-4 z-20">
                                        <span className="bg-lake-navy/60 backdrop-blur-md text-white text-xs font-medium px-3 py-1.5 rounded-full border border-white/20">
                                            {stay.category}
                                        </span>
                                    </div>
                                    <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-end">
                                        <div>
                                            <h3 className="text-2xl font-serif text-white mb-2">{stay.name}</h3>
                                            <div className="flex items-center gap-4 text-slate-300 text-sm">
                                                <span className="flex items-center gap-1.5"><Users size={16} className="text-gold" /> {stay.capacity}</span>
                                                <span className="flex items-center gap-1.5"><Maximize size={16} className="text-gold" /> {stay.size}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-6 bg-lake-navy flex justify-between items-center group-hover:bg-lake-blue transition-colors duration-500">
                                    <div className="flex flex-col">
                                        <span className="text-xs text-slate-400 uppercase tracking-wider mb-1">Starting from</span>
                                        <span className="text-gold font-medium text-lg">{stay.price}</span>
                                    </div>
                                    <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-gold group-hover:border-gold group-hover:text-lake-navy transition-all duration-300">
                                        <ArrowRight size={18} />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Stays;
