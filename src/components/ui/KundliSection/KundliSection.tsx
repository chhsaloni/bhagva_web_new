import kundli from "../../../assets/kundli.svg";
import { SaffronButton } from "../../common/Button";
import knowYourStar from "../../../data/KnowYourStar.json";

export const KundliSection = () => {
    return (
        <div className="h-[32rem] w-full mt-12" style={{ background: "linear-gradient(to bottom, rgba(255, 137, 60, 1), rgba(37, 16, 3, 1))", }} >
            <div className="flex flex-col md:flex-row justify-between items-center h-full px-8 md:px-16">
                <div className=" flex flex-col justify-between max-w-[48rem] h-[80%] text-white ">
                    <div className=" mt-6">
                        <h2 className="text-xl md:text-3xl font-bold leading-tight">
                            {knowYourStar.mainTitle}
                        </h2>
                        <p className="text-sm md:text-base text-white/90 mt-1">
                            {knowYourStar.subtitle}
                        </p>
                    </div>

                    <div className="my-5 mt-10 w-[80%]">
                        <h3 className="text-2xl md:text-4xl font-bold">
                            {knowYourStar.heading}
                        </h3>

                        <p className="text-sm md:text-base text-white/90">
                            {knowYourStar.description}
                        </p>
                    </div>

                    <SaffronButton className="h-10 px-6 w-64 rounded-full font-bold">
                        {knowYourStar.buttonText}
                    </SaffronButton>
                </div>

                <div className="mt-8 md:mt-0">
                    <img src={kundli} alt="Know Your Kundli" className="w-[30rem] md:w-[30rem]" />
                </div>
            </div>
        </div>
    );
};
