
const Footer = () => {
    return (
        <footer className="bg-luxury-black text-white/80 py-20 border-t border-white/10">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                {/* Brand */}
                <div className="space-y-4">
                    <h3 className="font-display text-2xl text-luxury-gold font-bold tracking-widest">VERIDIAN</h3>
                    <p className="text-sm font-light leading-relaxed">
                        Where luxury meets tranquility. Experience the finest hospitality in the heart of the city.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="space-y-4">
                    <h4 className="font-display text-lg text-white">Explore</h4>
                    <ul className="space-y-2 text-sm font-light">
                        <li><a href="#about" className="hover:text-luxury-gold transition-colors">About Us</a></li>
                        <li><a href="#rooms" className="hover:text-luxury-gold transition-colors">Rooms & Suites</a></li>
                        <li><a href="#dining" className="hover:text-luxury-gold transition-colors">Fine Dining</a></li>
                        <li><a href="#amenities" className="hover:text-luxury-gold transition-colors">Wellness</a></li>
                    </ul>
                </div>

                {/* Contact */}
                <div className="space-y-4">
                    <h4 className="font-display text-lg text-white">Contact</h4>
                    <ul className="space-y-2 text-sm font-light">
                        <li>123 Luxury Avenue, Metropolis</li>
                        <li>+1 (555) 123-4567</li>
                        <li>reservations@veridianhotel.com</li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div className="space-y-4">
                    <h4 className="font-display text-lg text-white">Newsletter</h4>
                    <p className="text-sm font-light">Subscribe for exclusive offers and updates.</p>
                    <div className="flex border-b border-white/20 pb-2">
                        <input
                            type="email"
                            placeholder="Your Email"
                            className="bg-transparent outline-none w-full text-sm placeholder-white/50"
                        />
                        <button className="text-luxury-gold hover:text-white uppercase text-xs tracking-wider transition-colors">Join</button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 mt-12 pt-8 border-t border-white/5 text-center text-xs text-white/40 font-light">
                &copy; {new Date().getFullYear()} Veridian Luxury Hotel. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
