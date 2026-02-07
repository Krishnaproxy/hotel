
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import Button from '../components/ui/Button';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const rooms = [
    {
        id: 1,
        title: "Deluxe King Suite",
        description: "Spacious elegance with panoramic city views and a king-sized haven of comfort.",
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
        price: "From $450/night"
    },
    {
        id: 2,
        title: "Executive Ocean View",
        description: "Wake up to the sound of the waves in this breathtaking suite featuring a private balcony.",
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
        price: "From $650/night"
    },
    {
        id: 3,
        title: "Presidential Penthouse",
        description: "The epitome of luxury. Private elevator access, personal butler, and unmatched opacity.",
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
        price: "From $1200/night"
    }
];

const Rooms = () => {
    return (
        <section id="rooms" className="py-24 bg-luxury-black text-white relative">
            <div className="container mx-auto px-6 mb-16 text-center">
                <span className="text-luxury-gold uppercase tracking-[0.2em] font-semibold text-sm block mb-4">Accommodations</span>
                <h2 className="font-display text-4xl md:text-5xl">Rooms & <span className="italic text-luxury-gold-light">Suites</span></h2>
            </div>

            <div className="container mx-auto px-6">
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={30}
                    slidesPerView={1}
                    breakpoints={{
                        768: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 3,
                        },
                    }}
                    navigation
                    pagination={{ clickable: true }}
                    loop={true}
                    autoplay={{ delay: 5000 }}
                    className="pb-12"
                >
                    {rooms.map((room) => (
                        <SwiperSlide key={room.id}>
                            <motion.div
                                whileHover={{ y: -10 }}
                                className="bg-luxury-navy/30 group cursor-pointer overflow-hidden border border-white/5 relative"
                            >
                                <div className="overflow-hidden h-80 relative">
                                    <img
                                        src={room.image}
                                        alt={room.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                                </div>
                                <div className="p-8 space-y-4">
                                    <h3 className="font-display text-2xl text-white group-hover:text-luxury-gold transition-colors">{room.title}</h3>
                                    <p className="text-white/70 font-light text-sm leading-relaxed">{room.description}</p>
                                    <div className="pt-4 flex items-center justify-between border-t border-white/10">
                                        <span className="text-luxury-gold font-semibold">{room.price}</span>
                                        <button className="text-white text-sm uppercase tracking-wider hover:text-luxury-gold flex items-center gap-2 transition-colors">
                                            Details <FiArrowRight />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            <div className="text-center mt-12">
                <Button variant="outline">View All Rooms</Button>
            </div>
        </section>
    );
};

export default Rooms;
