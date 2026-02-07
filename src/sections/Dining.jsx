
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';

const Dining = () => {
    return (
        <section id="dining" className="relative py-32 overflow-hidden flex items-center justify-center">
            {/* Parallax Background */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    alt="Fine Dining"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-luxury-black/70 mix-blend-multiply"></div>
            </div>

            <div className="relative z-10 container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-luxury-black/80 backdrop-blur-md p-12 border border-white/10 shadow-2xl"
                >
                    <span className="text-luxury-gold uppercase tracking-[0.2em] font-semibold text-sm block mb-4">Culinary Delights</span>
                    <h2 className="font-display text-4xl md:text-5xl text-white mb-6">
                        Savor the <span className="italic text-luxury-gold-light">Extraordinary</span>
                    </h2>
                    <p className="text-white/80 font-light mb-8 leading-relaxed">
                        Experience a symphony of flavors at our award-winning restaurant, 'Azure'. Our world-renowned chefs craft exquisite dishes using only the finest locally-sourced ingredients.
                    </p>
                    <div className="flex flex-col space-y-4 mb-8">
                        <div className="flex justify-between items-center text-white/90 border-b border-white/10 pb-2">
                            <span>Lobster Thermidor</span>
                            <span className="text-luxury-gold">$85</span>
                        </div>
                        <div className="flex justify-between items-center text-white/90 border-b border-white/10 pb-2">
                            <span>Wagyu Beef Carpaccio</span>
                            <span className="text-luxury-gold">$65</span>
                        </div>
                        <div className="flex justify-between items-center text-white/90 border-b border-white/10 pb-2">
                            <span>Truffle Risotto</span>
                            <span className="text-luxury-gold">$55</span>
                        </div>
                    </div>
                    <Button variant="primary">Reserve a Table</Button>
                </motion.div>

                {/* Maybe an image grid or empty space for visual balance created by background */}
            </div>
        </section>
    );
};

export default Dining;
