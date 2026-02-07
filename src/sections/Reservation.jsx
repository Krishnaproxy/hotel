
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';

const Reservation = () => {
    return (
        <section className="py-32 bg-luxury-navy relative overflow-hidden flex items-center justify-center text-center">

            <div className="container mx-auto px-6 relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="font-display text-4xl md:text-6xl text-white mb-8"
                >
                    Your Magnificent Escape <br />
                    <span className="italic text-luxury-gold">Awaits</span>
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <Button variant="primary">Check Availability</Button>
                </motion.div>
            </div>
        </section>
    );
};

export default Reservation;
