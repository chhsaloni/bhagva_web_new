import android from '../../../assets/android.png';
import iphone from '../../../assets/iphone.png';
import qrCode from '../../../assets/qrCode.png';
import Phone from '../../../assets/Phone.png';
import phoneBG from '../../../assets/phoneBG.svg';
import { Link } from 'react-router-dom';

export const DownloadAppSection = () => {
    return (
        <section className="relative bg-white  px-4 md:px-10 overflow-hidden">
            <div className="md:hidden flex flex-col items-center text-center space-y-6">
                <h2 className="text-2xl font text-[#F97316]">
                    Download Our App
                </h2>
                <div className="relative animate-fade-in-up animation-delay-200 flex justify-center items-center" style={{ backgroundImage: `url(${phoneBG})`, backgroundRepeat: 'no-repeat', backgroundSize: 'contain', backgroundPosition: 'center', width: "24rem", height: '24rem', }}>
                    <img src={Phone} alt="Phone Preview" className="w-[17rem] h-[16rem] object-contain drop-shadow-2xl z-10" />
                </div>
                <div className="relative w-40 h-40  rounded-lg p-4">
                    <img src={qrCode} alt="QR Code" className="w-full h-full object-contain" />
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#242323]" />
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#242323]" />
                </div>
                <div className="flex gap-4 justify-center">
                    <a href="https://play.google.com/store/apps/details?id=com.bhagva.life&hl=en" target="_blank" rel="noopener noreferrer">
                        <img src={android} alt="Android" className="h-10 object-contain" />
                    </a>
                    <a href="https://apps.apple.com/us/app/bhagva/id6680180380" target="_blank" rel="noopener noreferrer">
                        <img src={iphone} alt="iPhone" className="h-10 object-contain" />
                    </a>
                </div>

            </div>
            {/* Desktop version */}
            <div className="hidden  max-w-7xl mx-auto grid-cols-1 md:flex flex-row items-center gap-12">
                <div className=" flex flex-col  animate-fade-in-up w-[30rem] h-[34rem] mx-auto py-12">
                    <h2 className="text-3xl text-primary px-10">
                        Download our Mobile App
                    </h2>
                    <div className="relative w-[20rem] h-[20rem] px-3 py-8 rounded-lg mx-auto mt-10 ">
                        <img src={qrCode} alt="QR Code" className="w-[80%] h-80% object-contain mx-auto" />
                        <div className="absolute top-0 left-0 w-10 h-10 border-t border-l border-secondary" />
                        <div className="absolute bottom-0 right-0 w-10 h-10 border-b border-r border-secondary" />
                    </div>
                    <div className="flex gap-4 justify-center mt-4">
                        <Link to="https://apps.apple.com/us/app/bhagva/id6680180380">
                            <img src={android} alt="Android" className="w-30 h-12" />
                        </Link>
                        <Link to="https://play.google.com/store/apps/details?id=com.bhagva.life&hl=en">
                            <img src={iphone} alt="iPhone" className="w-30 h-12" />
                        </Link>
                    </div>
                </div>
                <div className="relative animate-fade-in-up animation-delay-200 flex justify-center items-center" style={{ backgroundImage: `url(${phoneBG})`, backgroundRepeat: 'no-repeat', backgroundSize: 'contain', backgroundPosition: 'center', width: "40rem", height: '41rem', }}>
                    <img src={Phone} alt="Phone Preview" className="w-[65%] h-[65%] object-contain drop-shadow-2xl z-10" />
                </div>
            </div>
        </section>
    );
};
