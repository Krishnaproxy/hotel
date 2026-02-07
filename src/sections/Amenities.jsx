
import { motion } from 'framer-motion';
import { FaSpa, FaSwimmingPool, FaConciergeBell, FaWifi, FaGlassCheers, FaCar } from 'react-icons/fa';

const amenities = [
    { icon: <FaSpa />, title: "Luxury Spa", description: "Rejuvenate your senses with our world-class treatments." },
    { icon: <FaSwimmingPool />, title: "Infinity Pool", description: "Soak in the sun with breathtaking skyline views." },
    { icon: <FaConciergeBell />, title: "24/7 Concierge", description: "Our dedicated team is at your service around the clock." },
    { icon: <FaWifi />, title: "High-Speed Wi-Fi", description: "Stay connected with seamless internet access throughout the property." },
    { icon: <FaGlassCheers />, title: "Private Bar", description: "Enjoy exclusive access to our premium lounge and bar." },
    { icon: <FaCar />, title: "Valet Parking", description: "Complimentary valet service for all our guests." },
];

const Amenities = () => {
    return (
        <section id="amenities" className="py-24 bg-luxury-cream text-luxury-black">
            <div className="container mx-auto px-6 text-center mb-16">
                <span className="text-luxury-green uppercase tracking-[0.2em] font-semibold text-sm block mb-4">Our Services</span>
                <h2 className="font-display text-4xl md:text-5xl">World-Class <span className="italic text-luxury-gold">Amenities</span></h2>
            </div>

            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {amenities.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        className="group p-8 border border-gray-200 hover:border-luxury-gold hover:shadow-lg transition-all duration-300 bg-white"
                    >
                        <div className="text-4xl text-luxury-gold mb-6 group-hover:scale-110 transition-transform duration-300">
                            {item.icon}
                        </div>
                        <h3 className="font-display text-xl font-bold mb-4">{item.title}</h3>
                        <p className="text-gray-600 font-light leading-relaxed">{item.description}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Amenities;
