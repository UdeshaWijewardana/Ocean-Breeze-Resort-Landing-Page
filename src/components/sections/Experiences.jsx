import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { experiencesData } from '../../data';

const ExperienceBlock = ({ item, index }) => {
    const ref = useRef(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 1024);
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
    const isEven = index % 2 === 0;

    return (
        <div ref={ref} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-24 mb-32 last:mb-0`}>
            <div className="w-full lg:w-1/2 relative h-[50vh] lg:h-[70vh] rounded-3xl overflow-hidden shadow-2xl bg-lake-navy/10">
                <motion.img
                    style={{ y: isMobile ? 0 : y, scale: 1.2 }}
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-lake-navy/10 mix-blend-multiply" />
            </div>

            <div className="w-full lg:w-1/2 flex flex-col justify-center px-4 lg:px-0">
                <motion.div
                    initial={{ opacity: 0, x: isMobile ? 0 : (isEven ? 50 : -50), y: isMobile ? 30 : 0 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <span className="text-gold tracking-widest uppercase text-sm font-semibold mb-4 block">
                        Experience 0{index + 1}
                    </span>
                    <h3 className="text-3xl md:text-5xl font-serif text-lake-navy mb-6 leading-tight">
                        {item.title}
                    </h3>
                    <p className="text-slate-600 text-lg leading-relaxed mb-8">
                        {item.description}
                    </p>
                    <button className="group flex items-center gap-4 text-lake-navy font-medium hover:text-gold transition-colors">
                        <span className="border-b border-lake-navy group-hover:border-gold pb-1 transition-colors">
                            Discover More
                        </span>
                        <span className="w-8 h-px bg-lake-navy group-hover:bg-gold transition-all group-hover:w-12" />
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

const Experiences = () => {
    return (
        <section id="experiences" className="py-24 bg-white relative z-10 overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="text-center mb-24 max-w-3xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-5xl font-serif text-lake-navy mb-6"
                    >
                        Curated For You
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-slate-600 text-lg"
                    >
                        Immerse yourself in nature and luxury. From thrilling water sports on Bolgoda Lake to serene moments by the pool.
                    </motion.p>
                </div>

                <div className="flex flex-col">
                    {experiencesData.map((item, index) => (
                        <ExperienceBlock key={item.id} item={item} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experiences;
