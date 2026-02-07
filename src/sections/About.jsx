
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';

const About = () => {
    return (
        <section id="about" className="py-24 bg-luxury-cream text-luxury-black relative overflow-hidden">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="space-y-8"
                >
                    <span className="text-luxury-green uppercase tracking-[0.2em] font-semibold text-sm">Our Story</span>
                    <h2 className="font-display text-4xl md:text-5xl leading-tight">
                        A Legacy of <span className="italic text-luxury-gold">Excellence</span>
                    </h2>
                    <p className="font-light text-lg text-gray-700 leading-relaxed">
                        Nestled in the heart of the city, Veridian has been a beacon of luxury hospitality for over a century. From our meticulously designing interiors to our world-class service, we strive to create an unforgettable experience for every guest.
                    </p>
                    <p className="font-light text-lg text-gray-700 leading-relaxed">
                        Our philosophy is simple: perfection in every detail. Whether you are here for business or leisure, our dedicated team is committed to ensuring your stay is nothing short of extraordinary.
                    </p>
                    <Button variant="secondary">
                        Read Our Story
                    </Button>
                </motion.div>

                {/* Image Content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <div className="absolute -top-4 -left-4 w-full h-full border-2 border-luxury-gold/30 z-0"></div>
                    <img
                        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                        alt="Hotel Interior"
                        className="relative z-10 w-full h-auto shadow-xl object-cover aspect-[4/5]"
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default About;
