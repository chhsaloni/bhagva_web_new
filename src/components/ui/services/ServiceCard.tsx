interface ServiceCardProps {
    title: string;
    description: string;
    image: string;
}

const ServiceCard = ({ title, description, image }: ServiceCardProps) => (
    <div className="relative w-full h-40  md:h-80 sm:w-full md:w-[173px]  rounded-xl overflow-hidden border-2 border-white bg-primary group cursor-pointer flex justify-center items-center">
        <img src={image} alt={title} className="w-[60%] sm:w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />

        <div className="absolute top-4 left-3 sm:left-3">
            <h3 className="text-white">{title}</h3>
        </div>
        <div
            className="absolute inset-0 flex flex-col items-center justify-between py-10
            md:bg-gradient-to-b from-black/40 via-black/20 to-black/60
            sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-500 ease-in-out"
        >
            <p className="text-white text-xs text-center gap-1 mx-3 mb-3 hidden sm:block">
                {description}
            </p>

            <button
                className="bg-primary  text-white px-4 py-2 rounded-full shadow-md hover:shadow-md
                absolute bottom-3 right-3
                sm:static 
                sm:translate-y-6 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 
                transition-all duration-500 ease-out"
            >
                Explore Now
            </button>
        </div>
    </div>
);

export default ServiceCard;
