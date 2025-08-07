import kundli from "../../../assets/kundli.svg";
import { SaffronButton } from "../../common/Button";
import knowYourStar from "../../../data/KnowYourStar.json";

export const KundliSection = () => {
    return (
        <div className="w-full mt-12" style={{ background: "linear-gradient(to bottom, rgba(255, 137, 60, 1), rgba(37, 16, 3, 1))", }} >
            <div className="flex flex-col-reverse md:flex-row justify-between items-center px-4 py-8 md:px-16 md:py-16">
                <div className="text-white text-center md:text-left max-w-2xl">
                    <h2 className="text-lg md:text-3xl font-bold leading-tight">
                        {knowYourStar.mainTitle}
                    </h2>
                    <p className="text-sm md:text-base text-white/90 mt-1">
                        {knowYourStar.subtitle}
                    </p>

                    <div className="mt-6 mb-6">
                        <h3 className="text-2xl md:text-4xl font-bold mb-2">
                            {knowYourStar.heading}
                        </h3>
                        <p className="text-sm md:text-base text-white/90 px-2 md:px-0">
                            {knowYourStar.description}
                        </p>
                    </div>

                    <div className="flex justify-center md:justify-start">
                        <SaffronButton className="h-10 px-6 w-full max-w-xs rounded-full font-bold">
                            {knowYourStar.buttonText}
                        </SaffronButton>
                    </div>
                </div>
                <div className="mb-8 md:mb-0">
                    <img src={kundli} alt="Know Your Kundli" className="w-[80%] max-w-xs mx-auto md:w-[30rem]" />
                </div>
            </div>
        </div>
    );
};
