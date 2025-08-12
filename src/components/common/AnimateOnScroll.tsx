import { useEffect, useRef, useState } from "react";

interface AnimateOnScrollProps {
    children: React.ReactNode;
    direction?: "left" | "right" | "up";
    delay?: number;
}

export default function AnimateOnScroll({
    children,
    direction = "up",
    delay = 0,
}: AnimateOnScrollProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    let translateClass = "";
    if (direction === "left") translateClass = "-translate-x-10";
    if (direction === "right") translateClass = "translate-x-10";
    if (direction === "up") translateClass = "translate-y-10";

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}s` }}
            className={`transform transition-all duration-700 ease-out
        ${isVisible ? "opacity-100 translate-x-0 translate-y-0" : `opacity-0 ${translateClass}`}
      `}
        >
            {children}
        </div>
    );
}
