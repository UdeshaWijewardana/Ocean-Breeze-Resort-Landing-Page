import { motion } from 'framer-motion';
import { heroData } from '../../data';
import { Calendar, Users, ChevronRight } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="relative h-[100svh] w-full flex items-center justify-center overflow-hidden">
            {/* Background Video/Image */}
            <div className="absolute inset-0 w-full h-full z-0 bg-lake-navy">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster={heroData.fallbackImage}
                    className="object-cover w-full h-full opacity-80"
                >
                    <source src={heroData.videoUrl} type="video/mp4" />
                </video>
                {/* Dark overlay for text readability */}
                <div className="absolute inset-0 bg-lake-navy/50 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-lake-navy/90 via-lake-navy/20 to-lake-navy/10"></div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-6 lg:px-12 z-10 text-center flex flex-col items-center mt-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="overflow-hidden"
                >
                    <motion.h1
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1], delay: 0.5 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 drop-shadow-2xl tracking-tight max-w-5xl"
                    >
                        {heroData.headline}
                    </motion.h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    className="text-lg md:text-2xl text-slate-200 mb-12 max-w-2xl font-light drop-shadow-md"
                >
                    {heroData.subhead}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.5 }}
                    className="flex flex-col sm:flex-row gap-4 mb-20 w-full sm:w-auto"
                >
                    <a href="#stays" className="px-8 py-4 bg-gold hover:bg-gold-light text-lake-navy rounded-full font-medium tracking-wide transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-2">
                        Book Your Stay <ChevronRight size={18} />
                    </a>
                    <a href="#experiences" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-full font-medium tracking-wide transition-all shadow-xl flex items-center justify-center">
                        Explore Experiences
                    </a>
                </motion.div>

                {/* Demo Booking Widget */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.8 }}
                    className="hidden md:flex bg-white/10 backdrop-blur-xl border border-white/20 p-3 rounded-full max-w-4xl w-full shadow-2xl items-center justify-between"
                >
                    <div className="flex items-center gap-4 px-6 border-r border-white/20 w-full">
                        <Calendar className="text-gold" size={24} />
                        <div className="text-left">
                            <p className="text-xs text-slate-300 uppercase tracking-widest font-semibold">Check In</p>
                            <p className="text-white font-medium mt-0.5">Select Date</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 px-6 border-r border-white/20 w-full">
                        <Calendar className="text-gold" size={24} />
                        <div className="text-left">
                            <p className="text-xs text-slate-300 uppercase tracking-widest font-semibold">Check Out</p>
                            <p className="text-white font-medium mt-0.5">Select Date</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 px-6 w-full">
                        <Users className="text-gold" size={24} />
                        <div className="text-left">
                            <p className="text-xs text-slate-300 uppercase tracking-widest font-semibold">Guests</p>
                            <p className="text-white font-medium mt-0.5">2 Adults</p>
                        </div>
                    </div>
                    <button className="bg-lake-navy text-white px-8 py-4 rounded-full font-medium hover:bg-lake-blue transition-colors flex-shrink-0 shadow-lg">
                        Check Availability
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
