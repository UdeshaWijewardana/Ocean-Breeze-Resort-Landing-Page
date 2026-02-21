import { motion } from 'framer-motion';
import { testimonialsData } from '../../data';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
    return (
        <section id="testimonials" className="py-24 bg-off-white overflow-hidden relative z-10">
            <div className="container mx-auto px-6 lg:px-12 mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-serif text-lake-navy mb-4">Guest Stories</h2>
                    <div className="h-px bg-gold w-24 mx-auto mb-6" />
                    <p className="text-slate-600 max-w-2xl mx-auto">Read what our guests have to say about their unforgettable experiences at Lake Resort Bolgoda.</p>
                </motion.div>
            </div>

            <div className="pl-6 lg:pl-12 pb-12">
                <motion.div
                    className="flex gap-6 lg:gap-8 cursor-grab active:cursor-grabbing pb-8 w-max"
                    drag="x"
                    dragConstraints={{ right: 0, left: -((testimonialsData.length * 400) - window.innerWidth + 100) }}
                    whileTap={{ cursor: "grabbing" }}
                >
                    {testimonialsData.map((testimonial, i) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="bg-white p-8 lg:p-10 rounded-3xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] w-[85vw] md:w-[400px] flex-shrink-0 relative border border-slate-100"
                        >
                            <Quote className="absolute top-8 right-8 text-gold/20" size={64} />

                            <div className="flex gap-1 mb-6">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} size={18} className="fill-gold text-gold" />
                                ))}
                            </div>

                            <p className="text-slate-700 text-lg leading-relaxed mb-8 relative z-10 min-h-[120px]">
                                "{testimonial.text}"
                            </p>

                            <div className="flex items-center gap-4">
                                <img
                                    src={testimonial.avatar}
                                    alt={testimonial.name}
                                    className="w-14 h-14 rounded-full object-cover border-2 border-gold/30"
                                />
                                <div>
                                    <h4 className="font-serif font-semibold text-lake-navy text-lg">{testimonial.name}</h4>
                                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Testimonials;
