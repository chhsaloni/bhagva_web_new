import { useState } from 'react';
import { CiPlay1 } from "react-icons/ci";
import carosal1 from '../../../assets/carosal1.png';
import carosal2 from '../../../assets/carosal2.png';
const images = [carosal1, carosal2];

export const HeroCarousel = () => {
    const [current, setCurrent] = useState(0);

    const prevSlide = () => {
        setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const nextSlide = () => {
        setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    return (
       <div className="relative w-full overflow-hidden h-[35.5rem] md:h-[40rem] lg:h-[48rem] xl:h-[35rem] rounded-b-2xl">


            <div
                className="flex transition-transform duration-700 ease-in-out h-full"
                style={{ transform: `translateX(-${current * 100}%)` }}
            >
                {images.map((image, index) => (
                    <div key={index} className="min-w-full h-full">
                        <img
                            src={image}
                            alt={`Slide ${index + 1}`}
                            className="w-full h-full object-cover"
                        />
                    </div>
                ))}
            </div>

            <button onClick={prevSlide} className="absolute top-1/2 left-2 sm:left-3 transform -translate-y-1/2 bg-white hover:bg-white rounded-full  sm:p-2 transition-all -scale-x-100" >
                <CiPlay1 className="w-2 h-2 sm:w-4 sm:h-4 text-black " />
            </button>
            <button onClick={nextSlide} className="absolute top-1/2 right-2 sm:right-3 transform -translate-y-1/2 bg-white hover:bg-white rounded-full p-1 sm:p-2 transition-all">
                <CiPlay1 className="w-2 h-2 sm:w-4 sm:h-4 text-black" />
            </button>
            <div className="absolute py-1 px-3 rounded-full bg-slate-300 bottom-2 sm:bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 opacity-90">
                {images.map((_, index) => (
                    <div key={index} className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${index === current ? 'bg-orange-500 px-3' : 'bg-white'}`} />
                ))}
            </div>
        </div>

    );
};
