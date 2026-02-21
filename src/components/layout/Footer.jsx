import { companyDetails } from '../../data';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-lake-navy text-white">
            <div className="container mx-auto px-6 lg:px-12 py-16 lg:py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

                    {/* Brand Info */}
                    <div className="col-span-1 md:col-span-2 lg:col-span-1">
                        <h2 className="text-2xl font-serif font-bold text-white mb-6">Bolgoda</h2>
                        <p className="text-slate-300 text-sm leading-relaxed mb-8 max-w-sm">
                            {companyDetails.tagline}. Experience boutique luxury amidst the natural beauty of the Bolgoda Environment Protection Area.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors hover:text-lake-navy">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors hover:text-lake-navy">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors hover:text-lake-navy">
                                <Twitter size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-medium mb-6 text-white font-serif tracking-wide">Explore</h3>
                        <ul className="space-y-4">
                            {['Home', 'Highlights', 'Experiences', 'Stays', 'Gallery', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a href={`#${item.toLowerCase()}`} className="text-slate-300 hover:text-gold transition-colors text-sm">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="col-span-1 md:col-span-2 lg:col-span-2">
                        <h3 className="text-lg font-medium mb-6 text-white font-serif tracking-wide">Contact Us</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <MapPin size={18} className="text-gold mt-1 flex-shrink-0" />
                                    <span className="text-slate-300 text-sm">{companyDetails.address}</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Mail size={18} className="text-gold flex-shrink-0" />
                                    <a href={`mailto:${companyDetails.email}`} className="text-slate-300 hover:text-white transition-colors text-sm">
                                        {companyDetails.email}
                                    </a>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Phone size={18} className="text-gold flex-shrink-0" />
                                    <div className="flex flex-col">
                                        <a href={`tel:${companyDetails.phone1.replace(/\s/g, '')}`} className="text-slate-300 hover:text-white transition-colors text-sm">
                                            {companyDetails.phone1}
                                        </a>
                                        <a href={`tel:${companyDetails.phone2.replace(/\s/g, '')}`} className="text-slate-300 hover:text-white transition-colors text-sm">
                                            {companyDetails.phone2}
                                        </a>
                                    </div>
                                </li>
                            </ul>

                            {/* Map Mock */}
                            <div className="w-full h-32 bg-white/5 rounded-xl border border-white/10 overflow-hidden relative group">
                                <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=6.711,79.93&zoom=12&size=400x200&sensor=false')] bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity duration-500 grayscale group-hover:grayscale-0"></div>
                                <div className="absolute inset-0 flex items-center justify-center p-4 text-center">
                                    <span className="text-sm font-medium text-white drop-shadow-md">View on Google Maps</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-400 text-xs">
                        &copy; {new Date().getFullYear()} Lake Resort Bolgoda. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="text-slate-400 hover:text-white text-xs transition-colors">Privacy Policy</a>
                        <a href="#" className="text-slate-400 hover:text-white text-xs transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
