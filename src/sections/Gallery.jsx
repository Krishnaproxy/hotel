
import { motion } from 'framer-motion';

const images = [
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
    "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1498&q=80",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
];

const Gallery = () => {
    return (
        <section id="gallery" className="py-24 bg-luxury-black text-white">
            <div className="container mx-auto px-6 text-center mb-16">
                <span className="text-luxury-gold uppercase tracking-[0.2em] font-semibold text-sm block mb-4">Gallery</span>
                <h2 className="font-display text-4xl md:text-5xl">Visual <span className="italic text-luxury-gold-light">Journey</span></h2>
            </div>

            <div className="container mx-auto px-6 columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                {images.map((src, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        className="break-inside-avoid overflow-hidden relative group"
                    >
                        <img
                            src={src}
                            alt={`Gallery Image ${index + 1}`}
                            className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Gallery;
