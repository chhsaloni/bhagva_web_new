import rawServices from '../../../data/Services.json';
import ServiceCard from './ServiceCard';
import HoroscopeImg from '../../../assets/NewHoroscope.png';
import BookPoojaImg from '../../../assets/BookPooja.png';
import LivePoojaImg from '../../../assets/Newlivepooja.png';
import VrDarshanImg from '../../../assets/VrDarshan.png';

const imageMap: Record<string, string> = {
    '/assets/NewHoroscope.png': HoroscopeImg,
    '/assets/BookPooja.png': BookPoojaImg,
    '/assets/Newlivepooja.png': LivePoojaImg,
    '/assets/VrDarshan.png': VrDarshanImg,
};

const services = rawServices.map(service => ({
    ...service,
    image: imageMap[service.image],
}));

const ServicesSection = () => (
    <section className="my-10 px-4">
        <h2 className="text-3xl font-extrabold text-black mb-3">Services</h2>
        <div className="flex gap-4  pb-2">
            {services.map(service => (
                <ServiceCard key={service.id} {...service} />
            ))}
        </div>
    </section>
);

export default ServicesSection;
