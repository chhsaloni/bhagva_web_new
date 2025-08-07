import { useState } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import kailashKhair from '../../../assets/kailashKhair.png';
const images = [kailashKhair, kailashKhair, kailashKhair];

export const HeroCarousel = () => {
    const [current, setCurrent] = useState(0);

    const prevSlide = () => {
        setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const nextSlide = () => {
        setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className="relative w-full overflow-hidden h-[300px] sm:h-[350px] md:h-[450px] lg:h-[550px]">
            <div className="flex transition-transform duration-700 ease-in-out h-full" style={{ transform: `translateX(-${current * 100}%)` }}>
                {images.map((image, index) => (
                    <div key={index} className="w-full flex-shrink-0 bg-cover bg-center" style={{ backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center', }} />
                ))}
            </div>
            <button onClick={prevSlide} className="absolute top-1/2 left-2 sm:left-3 transform -translate-y-1/2 bg-white/70 hover:bg-white rounded-full p-1 sm:p-2 transition-all">
                <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6 text-black" />
            </button>

            <button onClick={nextSlide} className="absolute top-1/2 right-2 sm:right-3 transform -translate-y-1/2 bg-white/70 hover:bg-white rounded-full p-1 sm:p-2 transition-all" >
                <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6 text-black" />
            </button>
            <div className="absolute bottom-2 sm:bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                {images.map((_, index) => (
                    <div key={index} className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${index === current ? 'bg-orange-500' : 'bg-gray-300'}`} />
                ))}
            </div>
        </div>
    );
};
