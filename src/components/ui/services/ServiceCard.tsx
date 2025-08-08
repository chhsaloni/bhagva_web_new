interface ServiceCardProps {
    title: string;
    description: string;
    image: string;
}

const ServiceCard = ({ title, description, image }: ServiceCardProps) => (
    <div className="relative w-screen sm:w-full md:w-[173px] h-[294px] rounded-xl overflow-hidden border-2 border-white group cursor-pointer">
        <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute top-4 left-3">
            <h3 className="text-white ">{title}</h3>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-between py-10  bg-gradient-to-b from-black/40 via-black/20 to-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out">
            <p className="text-white text-sm text-center px-3 mb-3">
                {description}
            </p>
            <button className="bg-gradient-to-r from-orange-400 to-orange-500 text-white px-4 py-2 rounded-full shadow-md hover:shadow-lg 
                         translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                Explore Now
            </button>
        </div>
    </div>
);

export default ServiceCard;
