import { useEffect, useRef, useState } from "react";
import testimonials from "../../../data/testimonial.json";

export const TestimonialSlider = () => {
    const topRowRef = useRef<HTMLDivElement>(null);
    const bottomRowRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const scrollRows = [
            { ref: topRowRef, step: 1 },
            { ref: bottomRowRef, step: -1 }
        ];

        const interval = setInterval(() => {
            if (isHovered) return;

            scrollRows.forEach(({ ref, step }) => {
                const el = ref.current;
                if (!el) return;

                el.scrollLeft += step;

                if (step > 0 && el.scrollLeft >= el.scrollWidth / 2) {
                    el.scrollLeft = 0;
                } else if (step < 0 && el.scrollLeft <= 0) {
                    el.scrollLeft = el.scrollWidth / 2;
                }
            });
        }, 25); // Speed control

        return () => clearInterval(interval);
    }, [isHovered]);

    const renderRow = (ref: React.RefObject<HTMLDivElement>,) => (
        <div
            ref={ref}
            className="flex gap-6 overflow-hidden whitespace-nowrap mb-4"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {[...testimonials, ...testimonials].map((testimonial, idx) => (
                <div key={idx} className="min-w-[280px] md:min-w-[300px] h-40 flex flex-col justify-between my-2 overflow-hidden bg-white border border-gray-200 rounded-xl shadow-md px-5 py-4 transition-transform hover:scale-[1.02] hover:shadow-lg duration-300 ease-in-out">
                    <p className="text-sm text-gray-700 leading-relaxed pr-2 overflow-hidden">
                        “{testimonial.message}”
                    </p>
                    <div className="flex items-center gap-3">
                        <img src={testimonial.avatar} alt={testimonial.name} className="w-9 h-9 rounded-full object-cover border-2 border-primary" />
                        <p className="text-primary font-semibold text-sm">
                            {testimonial.name}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );

    return (
        <div className="relative w-full bg-white px-4 md:px-8 py-10 overflow-hidden">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl md:text-2xl font-bold text-black">Testimonials</h2>
                <a href="/testimonials" className="text-primary text-sm md:text-base font-semibold hover:underline"  >
                    See all
                </a>
            </div>

            {renderRow(topRowRef)}
            {renderRow(bottomRowRef)}

            <div className="absolute top-0 left-0 h-full w-10 bg-gradient-to-r from-white to-transparent pointer-events-none" />
            <div className="absolute top-0 right-0 h-full w-10 bg-gradient-to-l from-white to-transparent pointer-events-none" />
        </div>
    );
};
