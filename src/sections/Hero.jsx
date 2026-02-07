
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';

const Hero = () => {
    return (
        <section id="hero" className="relative w-full h-screen overflow-hidden">
            {/* Background Image/Video */}
            <div className="absolute inset-0">
                <video
                    className="w-full h-full object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                >
                    {/* Placeholder for video. Using an image as fallback/poster */}
                    <source src="" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-luxury-black/90"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-luxury-gold uppercase tracking-[0.3em] text-sm md:text-base mb-4 font-semibold"
                >
                    Welcome to Veridian
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="font-display text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight drop-shadow-lg"
                >
                    Timeless <br className="hidden md:block" />
                    <span className="italic font-serif text-luxury-gold-light">Elegance</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="font-light text-white/90 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed font-sans"
                >
                    Discover a sanctuary of refined luxury where every detail is curated for your comfort and delight.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="flex flex-col md:flex-row gap-6"
                >
                    <Button variant="primary">
                        Book Your Stay
                    </Button>
                    <Button variant="outline">
                        Explore Suites
                    </Button>
                </motion.div>
            </div>

            {/* Scroll Down Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/50 text-sm tracking-widest uppercase cursor-pointer"
            >
                Scroll <span className="block text-center mt-2 text-xl">↓</span>
            </motion.div>
        </section>
    );
};

export default Hero;
