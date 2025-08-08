import storeImage from "../../../assets/StoreImg.png";
import { SaffronButton } from "../../common/Button";
import ourStoreData from "../../../data/OurStore.json";

export const OurStoreSection = () => {
    return (
        <div className="w-full mt-16   md:pl-8" style={{ background: "linear-gradient(to bottom, rgba(245, 115, 33, 1), rgba(165, 91, 17, 1))", }} >
            <div className="flex flex-col-reverse md:flex-row items-center justify-between h-full md:h-[32rem]">
                <div className="text-white w-full md:w-1/2 space-y-6 h-full flex flex-col justify-between py-8 md:py-10 px-4">
                    <div>
                        <h2 className="text-2xl md:text-3xl leading-tight">
                            {ourStoreData.mainTitle}
                        </h2>
                        <p className="text-xs md:text-base text-white/90 mt-1">
                            {ourStoreData.subtitle}
                        </p>
                    </div>
                    <div>
                        <h3 className="text-2xl md:text-4xl font-bold">
                            {ourStoreData.heading}
                        </h3>
                        <p className="text-sm md:text-base text-white/90 mt-2">
                            {ourStoreData.description}
                        </p>
                    </div>
                    <SaffronButton className="h-10 px-6 w-full md:w-64 rounded-full">
                        {ourStoreData.buttonText}
                    </SaffronButton>
                </div>
                <div className="w-full md:w-1/3 h-[300px] md:h-full flex justify-center md:justify-end">
                    <img src={storeImage} alt="Sanatan Store Products" className="h-full w-full object-cover rounded-lg shadow-lg" />
                </div>
            </div>
        </div>
    );
};
