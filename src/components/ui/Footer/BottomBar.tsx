import { FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube, FaMapPin, FaEnvelope, FaPhone } from "react-icons/fa";
import { Link } from "react-router-dom";
import playStore from '../../../assets/android.png';
import appStore from '../../../assets/iphone.png';
import BhagvaLogo from '../../../assets/BhagvaLogo.png';

export const BottomBar = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 py-6 text-primary">
            {/* Desktop */}
            <div className="hidden md:block">
                {/* Logo + Terms + Copyright */}
                <div className="flex flex-row justify-between md:mr-4">
                    <div className="flex flex-col border-b border-orange-100 pb-4 w-80">
                        <img src={BhagvaLogo} alt="BhagvaLogo" className="h-10 mb-2 w-32" />
                        <div className="flex flex-wrap items-center gap-2 text-xs text-black">
                            <div className="flex flex-row ">
                                <Link to="#" className="hover:underline w-24 ">Privacy Policy</Link>
                                <span>·</span>
                                <Link to="#" className="hover:underline w-36">Terms and Conditions</Link>
                            </div>
                            <span className="ml-0">
                                © 2025 <span className="text-primary">Bhagva Ontech Pvt Ltd</span> . All rights reserved.
                            </span>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <Link to="https://play.google.com/store/apps/details?id=com.bhagva.life&hl=en" target="_blank" rel="noopener noreferrer" className="transition-transform duration-300 hover:scale-105 hover:brightness-110" >
                            <img src={playStore} alt="Google Play" className="h-10" />
                        </Link>

                        <Link to="https://apps.apple.com/us/app/bhagva/id6680180380" target="_blank" rel="noopener noreferrer" className="transition-transform duration-300 hover:scale-105 hover:brightness-110"  >
                            <img src={appStore} alt="App Store" className="h-10" />
                        </Link>
                    </div>

                </div>
                <div className="flex justify-between items-start mt-6">
                    <div className="flex space-x-6 text-primary text-xl">
                        <FaFacebookF size={20} className="cursor-pointer hover:text-primary/70" />
                        <FaTwitter size={20} className="cursor-pointer hover:text-primary/70" />
                        <FaYoutube size={20} className="cursor-pointer hover:text-primary/70" />

                        <Link to="https://www.linkedin.com/company/bhagvaofficial/" target="_blank" rel="noopener noreferrer" className="cursor-pointer hover:text-primary/70">
                            <FaLinkedinIn size={20} />
                        </Link>
                    </div>
                    <div className="flex items-start gap-2 max-w-sm text-black text-xs">
                        <FaMapPin className="text-primary mt-1" size={20} />
                        <span>
                            Unit No. 442-43, Tower B3, Spaze IT Park, Sector-49, Sohna Road, Gurgaon, Gurugram, Haryana, India, 122018.
                        </span>
                    </div>
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.href = "mailto:info@bhagva.in"} >
                        <FaEnvelope className="w-5 h-5 text-primary" />
                        <span className="text-xs">info@bhagva.in</span>
                    </div>

                    <div className="flex items-center gap-1 text-black text-sm">
                        <FaPhone className="text-primary" size={20} />
                        <span>+91 9667877992</span>
                    </div>

                </div>
            </div>

            <div className="block md:hidden space-y-4">
                <div className="flex items-start gap-2 text-xs">
                    <FaMapPin className="w-5 h-5 mt-1 text-primary" />
                    <p className="leading-snug">
                        Unit No. 442-443, Tower B3, Spaze IT Park, Sector-49, Sohna Road, Gurgaon, Gurugram, Haryana, India, 122018.
                    </p>
                </div>
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.href = "mailto:info@bhagva.in"} >
                    <FaEnvelope className="w-5 h-5 text-primary" />
                    <span className="text-xs">info@bhagva.in</span>
                </div>

                <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.href = "tel:+919687877982"}>
                    <FaPhone className="w-5 h-5 text-primary" />
                    <span className="text-xs">+91 9667877992</span>
                </div>

                <div>
                    <p className="text-sm  mb-2 text-primary">Follow us on</p>
                    <div className="flex gap-4 text-xl text-primary">
                        <FaFacebookF size={20} />
                        <FaTwitter size={20} />
                        <FaYoutube size={20} />
                        <FaLinkedinIn size={20} />
                    </div>
                </div>
                <div className="text-xs text-gray-600 pt-2">
                    © 2025 Bhagva Ontech Pvt Ltd. All rights reserved.
                </div>
            </div>
        </div>
    );
};
