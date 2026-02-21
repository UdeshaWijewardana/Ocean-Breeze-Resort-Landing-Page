import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryData } from '../../data';
import { X, ZoomIn } from 'lucide-react';

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    // Simple masonry distribution
    const col1 = galleryData.filter((_, i) => i % 3 === 0);
    const col2 = galleryData.filter((_, i) => i % 3 === 1);
    const col3 = galleryData.filter((_, i) => i % 3 === 2);

    return (
        <section id="gallery" className="py-24 bg-white relative z-10">
            <div className="container mx-auto px-6 lg:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex justify-between items-end mb-16"
                >
                    <div>
                        <h2 className="text-4xl md:text-5xl font-serif text-lake-navy mb-4">Capturing Moments</h2>
                        <div className="h-px bg-gold w-24" />
                    </div>
                    <button className="hidden md:block text-lake-navy border-b border-lake-navy pb-1 font-medium hover:text-gold hover:border-gold transition-colors">
                        View Instagram
                    </button>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Column 1 */}
                    <div className="flex flex-col gap-6">
                        {col1.map((img, i) => (
                            <motion.div
                                key={img.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="relative group rounded-2xl overflow-hidden cursor-pointer bg-slate-100"
                                onClick={() => setSelectedImage(img)}
                            >
                                <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-lake-navy/0 group-hover:bg-lake-navy/40 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <ZoomIn className="text-white drop-shadow-lg" size={32} />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    {/* Column 2 */}
                    <div className="flex flex-col gap-6 pt-0 md:pt-12">
                        {col2.map((img, i) => (
                            <motion.div
                                key={img.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
                                className="relative group rounded-2xl overflow-hidden cursor-pointer bg-slate-100"
                                onClick={() => setSelectedImage(img)}
                            >
                                <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-lake-navy/0 group-hover:bg-lake-navy/40 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <ZoomIn className="text-white drop-shadow-lg" size={32} />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    {/* Column 3 */}
                    <div className="flex flex-col gap-6 pt-0 lg:pt-24">
                        {col3.map((img, i) => (
                            <motion.div
                                key={img.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 + 0.4 }}
                                className="relative group rounded-2xl overflow-hidden cursor-pointer bg-slate-100"
                                onClick={() => setSelectedImage(img)}
                            >
                                <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-lake-navy/0 group-hover:bg-lake-navy/40 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <ZoomIn className="text-white drop-shadow-lg" size={32} />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] bg-lake-navy/95 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button
                            className="absolute top-6 right-6 lg:top-12 lg:right-12 text-white/70 hover:text-white transition-colors"
                            onClick={() => setSelectedImage(null)}
                        >
                            <X size={40} />
                        </button>
                        <motion.img
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            src={selectedImage.src}
                            alt={selectedImage.alt}
                            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Gallery;
