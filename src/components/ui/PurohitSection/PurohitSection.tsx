import P1 from "../../../assets/p1.png";
import P2 from "../../../assets/p2.jpg";
import P3 from "../../../assets/p3.jpg";
import P4 from "../../../assets/p4.jpg";
import P5 from "../../../assets/p5.jpg";
import { SaffronButton } from "src/components/common/Button";
import { Link } from "react-router-dom";

const PurohitSection = () => {
    return (
        <section className="my-10 px-4 lg:px-0">
            <div className="flex flex-col justify-between sm:flex-row  sm:items-center gap-2">
                <h2 className="text-xl md:text-2xl text-black font-semibold sm:w-[80%]">
                    Sanatan Purohits You Can Trust
                </h2>
                <Link to="#" className="text-primary text-sm hover:underline self-start sm:self-center">
                    See all
                </Link>
            </div>
            <p className="text-sm text-secondary mt-2 flex gap-4 justify-evenly">
                From sacred rituals to life’s spiritual milestones, our Vedic scholars
                offer authentic ceremonies and heartfelt guidance across India and
                beyond.</p> <p> Whether streaming live from divine temples or conducting the
                    ritual from the comfort of your home, our learned Vedic pandits stand by
                    to assist you in your spiritual journey.
            </p>
            <div className="md:hidden">
                <div className="mt-6 flex gap-4 overflow-x-auto  scrollbar-hide snap-x">
                    {[P3, P2, P1, P5, P4].map((img, idx) => (
                        <img key={idx} src={img} alt={`Purohit ${idx + 1}`} className="rounded-xl object-cover w-44 h-64 flex-shrink-0 snap-center" />
                    ))}

                </div>
                <SaffronButton className="w-full h-10 mt-4">
                    Schedule My Pooja
                </SaffronButton>
            </div>
            {/* Desktop view - original layout */}
            <div className="mt-6 hidden md:flex flex-row gap-2 flex-wrap md:flex-nowrap object-cover">
                <div className="flex flex-col justify-between md:pr-6 lg:pr-0 ">
                    <div className="flex flex-row gap-2 flex-wrap md:flex-nowrap">
                        <img src={P3} alt="Purohit 1" className="rounded-xl object-cover w-28 h-48" />
                        <img src={P2} alt="Purohit 2" className="rounded-xl object-cover w-40 h-60" />
                    </div>
                    <SaffronButton className="w-64 h-8">
                        Schedule My Pooja
                    </SaffronButton>
                </div>
                <img src={P1} alt="Purohit 3" className="rounded-xl object-cover w-40 h-80" />
                <div className="flex flex-col gap-2">
                    <img src={P5} alt="Purohit 5" className="rounded-xl object-cover w-60 h-28" />
                    <img src={P4} alt="Purohit 4" className="rounded-xl object-cover w-60 h-48" />
                </div>
            </div>
        </section>
    );
};

export default PurohitSection;
