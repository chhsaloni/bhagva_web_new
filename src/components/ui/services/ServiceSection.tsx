import rawServices from '../../../data/Services.json';
import ServiceCard from './ServiceCard';
import HoroscopeImg from '../../../assets/s1.png';
import BookPoojaImg from '../../../assets/s2.png';
import LivePoojaImg from '../../../assets/s3.png';
import VrDarshanImg from '../../../assets/s4.png';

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
    <section className="my-10 px-4 lg:px-0">
        <h2 className="text-2xl text-black mb-3  sm:text-left ">Services</h2>

        {/* Center container */}
        <div className="w-full flex justify-center ">
            <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 w-full">
                {services.map(service => (
                    <ServiceCard routePath={service.path} key={service.id} {...service} />
                ))}
            </div>
        </div>
    </section>
);


export default ServicesSection;
