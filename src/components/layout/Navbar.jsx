import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { companyDetails } from '../../data';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Highlights', href: '#highlights' },
        { name: 'Experiences', href: '#experiences' },
        { name: 'Stays', href: '#stays' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'Contact', href: '#contact' },
    ];

    const handleNavClick = (e, href) => {
        e.preventDefault();
        setMobileMenuOpen(false);
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-4 glass' : 'py-6 bg-transparent'
                    }`}
            >
                <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
                    <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="flex items-center gap-2 z-50">
                        <h1 className={`text-2xl font-serif font-bold tracking-tight transition-colors duration-300 ${scrolled ? 'text-lake-navy' : 'text-white text-shadow'}`}>
                            Bolgoda
                        </h1>
                    </a>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        <ul className="flex items-center gap-8">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        onClick={(e) => handleNavClick(e, link.href)}
                                        className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:text-gold ${scrolled ? 'text-slate-700' : 'text-slate-100 text-shadow-sm'
                                            }`}
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <a
                            href="#stays"
                            onClick={(e) => handleNavClick(e, '#stays')}
                            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${scrolled
                                    ? 'bg-lake-navy text-white hover:bg-lake-blue shadow-md'
                                    : 'bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white hover:text-lake-navy'
                                }`}
                        >
                            Book Now
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden z-50 p-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? (
                            <X className={scrolled || mobileMenuOpen ? 'text-slate-800' : 'text-white'} size={24} />
                        ) : (
                            <Menu className={scrolled ? 'text-slate-800' : 'text-white text-shadow'} size={24} />
                        )}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl flex flex-col justify-center items-center"
                    >
                        <ul className="flex flex-col items-center gap-8">
                            {navLinks.map((link, i) => (
                                <motion.li
                                    key={link.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 + 0.2 }}
                                >
                                    <a
                                        href={link.href}
                                        onClick={(e) => handleNavClick(e, link.href)}
                                        className="text-2xl font-serif text-lake-navy hover:text-gold transition-colors"
                                    >
                                        {link.name}
                                    </a>
                                </motion.li>
                            ))}
                            <motion.li
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: navLinks.length * 0.1 + 0.2 }}
                                className="mt-4"
                            >
                                <a
                                    href="#stays"
                                    onClick={(e) => handleNavClick(e, '#stays')}
                                    className="px-8 py-3 bg-lake-navy text-white rounded-full font-medium shadow-lg hover:bg-lake-blue transition-colors"
                                >
                                    Book Your Stay
                                </a>
                            </motion.li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
