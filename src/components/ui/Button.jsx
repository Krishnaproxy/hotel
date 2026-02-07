
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "px-8 py-3 uppercase tracking-widest text-sm font-semibold transition-all duration-300 relative overflow-hidden group";

    const variants = {
        primary: "bg-transparent border border-luxury-gold text-luxury-gold hover:text-luxury-black",
        secondary: "bg-luxury-gold text-luxury-black hover:bg-luxury-gold-light",
        outline: "border border-white/20 text-white hover:bg-white hover:text-luxury-black",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            <span className="relative z-10">{children}</span>
            {variant === 'primary' && (
                <span className="absolute inset-0 bg-luxury-gold transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out -z-0"></span>
            )}
        </motion.button>
    );
};

export default Button;
