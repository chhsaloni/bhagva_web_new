// components/Jaap/JaapSection.tsx
import jaapData from '../../../data/jaap.json';
import jaap from '../../../assets/jaap.png'

const JaapSection = () => (
    <section className="my-10 p-4 border rounded-md bg-[#F9F9F9]">
        <img src={jaap} alt="Jaap Image" />
        <h3 className="text-xl  text-gray-800">{jaapData.title}</h3>
        <p className="text-sm text-gray-600">{jaapData.description}</p>
        <button className="mt-4 bg-orange-500 text-white py-2 px-4 rounded-full">
            Start Chant
        </button>
    </section>
);

export default JaapSection;
