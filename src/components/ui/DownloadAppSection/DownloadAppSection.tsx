import android from '../../../assets/android.png';
import iphone from '../../../assets/iphone.png';
import qrCode from '../../../assets/qrCode.png';
import Phone from '../../../assets/Phone.png'
import phoneBG from '../../../assets/phoneBG.svg'
export const DownloadAppSection = () => {
    return (
        <section className="relative bg-white py-16 px-6 md:px-16 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
                <div className="space-y-6 animate-fade-in-up">
                    <h2 className="text-3xl font-bold text-primary">
                        Download our Mobile App
                    </h2>
                    <div className="relative w-48 h-48  p-6 rounded-lg shadow-md">
                        <img src={qrCode} alt="QR Code" className="w-full h-full object-contain" />
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-primary" />
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-primary" />
                    </div>
                    <div className="flex gap-4">
                        <img src={android} alt="Android" className="w-30 h-12" />
                        <img src={iphone} alt="iPhone" className="w-30 h-12" />
                    </div>
                </div>
                <div className="relative animate-fade-in-up animation-delay-200 flex justify-center items-center" style={{ backgroundImage: `url(${phoneBG})`, backgroundRepeat: 'no-repeat', backgroundSize: 'contain', backgroundPosition: 'center', width: '100%', height: '100%', }}>
                    <img src={Phone} alt="Phone Preview" className="w-[80%] h-[80%] object-contain drop-shadow-2xl z-10" />
                </div>

            </div>
        </section>
    );
};
