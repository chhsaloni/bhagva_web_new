// components/Jaap/JaapSection.tsx
import jaapData from '../../../data/jaap.json';
import jaap from '../../../assets/jaap.png';
import { SaffronButton } from 'src/components/common/Button';

const JaapSection = () => (
    <section className="my-10 px-4">
        <h2 className="text-sm font-medium text-black mb-2">Jaap</h2>
        <hr className="border-t border-primary mb-4 " />

        <div className="rounded-xl overflow-hidden shadow-md bg-white max-w-xs">
            <div className="relative">
                <img src={jaap} alt="Jaap Image" className="w-full  object-cover" />
                <span className="absolute top-2 left-2 bg-orange-500 text-white text-xs font-medium px-3 py-1 rounded-full shadow">
                    Trending
                </span>
            </div>

            <div className="p-3">
                <h3 className="text-base font-semibold text-gray-900">
                    {jaapData.title}
                </h3>
                {/* <p className="text-sm text-gray-500">{jaapData.description}</p> */}

                <SaffronButton className="w-32 h-8 mt-2 font-medium text-xs shadow-md">
                    Start Chant
                </SaffronButton>
            </div>
        </div>
    </section>
);

export default JaapSection;
