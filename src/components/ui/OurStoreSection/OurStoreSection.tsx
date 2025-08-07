import storeImage from "../../../assets/StoreImg.png";
import { SaffronButton } from "../../common/Button";
import ourStoreData from "../../../data/OurStore.json";


export const OurStoreSection = () => {
    return (
        <div className="h-[32rem] w-full mt-16" style={{ background: "linear-gradient(to bottom, rgba(245, 115, 33, 1), rgba(165, 91, 17, 1))", }} >
            <div className="flex flex-col md:flex-row justify-between items-center h-full pl-4 md:pl-8">
                <div className="flex flex-col justify-between h-[80%] w-[60%] text-white ml-2 ">
                    <div className="mb-3">
                        <h2 className="text-xl md:text-3xl font-bold leading-tight">
                            {ourStoreData.mainTitle}
                        </h2>
                        <p className="text-sm md:text-base text-white/90 mt-1">
                            {ourStoreData.subtitle}
                        </p>
                    </div>
                    <div className="my-5 mt-10 w-[80%]">
                        <h3 className="textext-3xl md:text-4xl font-bold">
                            {ourStoreData.heading}
                        </h3>
                        <p className="text-sm md:text-base text-white/90">
                            {ourStoreData.description}
                        </p>
                    </div>
                    <SaffronButton className="h-10 px-6 w-64 rounded-full font-bold">
                        {ourStoreData.buttonText}
                    </SaffronButton>
                </div>
                <div className=" md:mt-0">
                    <img src={storeImage} alt="Sanatan Store Products" className="w-[24rem] md:w-[30rem] h-[32rem] rounded-lg shadow-lg mr-0 pr-0" />
                </div>
            </div>
        </div>
    );
};
