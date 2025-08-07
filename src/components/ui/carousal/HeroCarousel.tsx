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
        <div className="relative w-full overflow-hidden rounded-lg h-[300px] md:h-[400px] lg:h-[500px]">
            <div className="flex transition-transform duration-700 ease-in-out w-full h-full" style={{ transform: `translateX(-${current * 100}%)` }}>
                {images.map((image, index) => (
                    <div key={index} className="w-full flex-shrink-0 bg-cover bg-center" style={{ backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center', }} />
                ))}
            </div>

            <button onClick={prevSlide} className="absolute top-1/2 left-3 transform -translate-y-1/2 bg-white/70 rounded-full p-1" >
                <ChevronLeft />
            </button>

            <button onClick={nextSlide} className="absolute top-1/2 right-3 transform -translate-y-1/2 bg-white/70 rounded-full p-1"  >
                <ChevronRight />
            </button>

            <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-2">
                {images.map((_, index) => (
                    <div key={index} className={`w-3 h-3 rounded-full ${index === current ? 'bg-orange-500' : 'bg-gray-300'}`} />
                ))}
            </div>
        </div>
    );
};
