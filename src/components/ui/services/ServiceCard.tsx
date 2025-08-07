interface ServiceCardProps {
    title: string;
    description: string;
    image: string;
}

const ServiceCard = ({ title, image }: ServiceCardProps) => (
    <div className="flex flex-col items-center justify-start bg-primary rounded-xl border w-[173px] h-[294px] aspect-[163/277]">
        <img src={image} alt={title} className="w-full h-full object-contain " />
        <h3 className="text-white font-black text-lg text-center">{title}</h3>
        {/* <p>{description}</p> */}
    </div>
);

export default ServiceCard;
