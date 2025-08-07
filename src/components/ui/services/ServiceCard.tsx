interface ServiceCardProps {
    title: string;
    description: string;
    image: string;
}
const ServiceCard = ({ title, image }: ServiceCardProps) => (
    <div className="w-screen sm:w-full md:w-[173px] h-[294px] flex flex-col bg-primary rounded-xl overflow-hidden border-2 border-white">
        <div className="flex-1">
            <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
        <div className="py-2">
            <h3 className="text-white font-black text-lg text-center">{title}</h3>
        </div>
    </div>
);

export default ServiceCard;
