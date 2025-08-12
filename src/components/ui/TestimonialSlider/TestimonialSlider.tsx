import { useEffect, useRef, useState } from "react";
import testimonials from "../../../data/testimonial.json";
import { Link } from "react-router-dom";
import p1 from "../../../assets/p1.png";

export const TestimonialSlider = () => {
    const rowRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const step = 1; // positive -> left to right

        const interval = setInterval(() => {
            if (isHovered) return;

            const el = rowRef.current;
            if (!el) return;

            el.scrollLeft += step;

            if (el.scrollLeft >= el.scrollWidth / 2) {
                el.scrollLeft = 0;
            }
        }, 25);

        return () => clearInterval(interval);
    }, [isHovered]);

    return (
        <div className="relative w-full bg-white px-4 md:px-10 py-10 overflow-hidden">
            <div className="flex justify-between items-center mb-6 px-4">
                <h2 className="text-xl md:text-2xl text-black">Testimonials</h2>
                <Link to="/testimonials" className="text-primary text-sm md:text-base hover:underline" >
                    See all
                </Link>
            </div>
            <div ref={rowRef} className="flex gap-6 overflow-hidden" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} >
                {[...testimonials, ...testimonials].map((testimonial, idx) => (
                    <div key={idx} className="min-w-[30rem] h-40 flex flex-col  justify-between my-2 overflow-hidden bg-white border border-gray-200 rounded-xl shadow-md px-8 py-4 transition-transform hover:scale-[1.02] hover:shadow-lg duration-300 ease-in-out" >
                        <p className="text-xs text-gray-700 leading-relaxed w-[80%] line-clamp-3">
                            “{testimonial.message}”
                        </p>


                        <div className="flex items-center gap-3">
                            <img
                                src={p1}
                                alt={testimonial.name}
                                className="w-9 h-9 rounded-full object-cover border-2 border-primary"
                            />
                            <p className="text-primary text-sm">{testimonial.name}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Fading edges */}
            <div className="absolute top-0 left-0 h-full w-10 bg-gradient-to-r from-white to-transparent pointer-events-none" />
            <div className="absolute top-0 right-0 h-full w-10 bg-gradient-to-l from-white to-transparent pointer-events-none" />
        </div>
    );
};
