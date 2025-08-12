import { useEffect, useState } from "react";
import { FaMapMarkerAlt, FaSearch } from "react-icons/fa";
export default function SearchLocation() {
    const [fade, setFade] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setFade(window.scrollY > 200);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);


    return (
        <div className={`absolute top-[80px] left-1/2 transform -translate-x-1/2 transition-opacity duration-500 z-30 ${fade ? "opacity-0" : "opacity-100"}`} >
            <div className="flex items-center gap-2 px-4 py-2">
                <button className="flex justify-between items-center gap-1 bg-white rounded-full h-8 w-30 shadow-md px-3 py-1">
                    <FaMapMarkerAlt className="text-primary w-4 h-4  " />
                    <span className="text-primary text-sm  h-5 ">New Delhi</span>
                </button>

                <div className="flex items-center bg-white rounded-full h-8 w-52 shadow-md px-3 py-1 flex-1">
                    <FaSearch className=" w-4 h-4 mr-2 text-gray-400" />
                    <input type="text" placeholder="Search Mandir, Puja, Pandit etc." className="bg-transparent outline-none border-none focus:outline-none text-xs w-full" />
                </div>
            </div>
        </div>
    );
}
