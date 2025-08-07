import { FaFacebookF, FaTwitter, FaYoutube, FaLinkedinIn } from 'react-icons/fa';
import { MdEmail, MdLocationOn, MdPhone } from 'react-icons/md';
import playStore from '../../../assets/android.png';
import appStore from '../../../assets/iphone.png';
import BhagvaLogo from '../../../assets/BhagvaLogo.png';

export const BottomBar = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 py-6">
            {/* Top Row: Logo + Legal */}
            <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 gap-6 border-b pb-4 border-orange-100">
                <img src={BhagvaLogo} alt="BhagvaLogo" className="h-8" />
                <div className="flex gap-4 items-center">
                    <a href="#" className="hover:underline">Privacy Policy</a>
                    <a href="#" className="hover:underline">Terms and Conditions</a>
                </div>
                <p>© 2025 Bhagva Ontech Pvt Ltd. All rights reserved.</p>
            </div>

            {/* Bottom Row: Socials, Address, Contact, Apps */}
            <div className="flex flex-col md:flex-row justify-between items-center mt-4 text-sm gap-6">
                {/* Socials */}
                <div className="flex space-x-4 text-primary">
                    <FaFacebookF />
                    <FaTwitter />
                    <FaYoutube />
                    <FaLinkedinIn />
                </div>

                {/* Address */}
                <div className="flex items-center gap-2 text-center md:text-left">
                    <MdLocationOn className="text-primary" />
                    <span>
                        Unit No. 442-443, Tower B3, Spaze IT Park, Sector-49, Sohna Road,<br />
                        Gurgaon, Gurugram, Haryana, India, 122018.
                    </span>
                </div>

                {/* Contact */}
                <div className="flex gap-4 items-center">
                    <div className="flex items-center gap-1">
                        <MdEmail className="text-primary" /> info@bhagva.in
                    </div>
                    <div className="flex items-center gap-1">
                        <MdPhone className="text-primary" /> +91 9687877982
                    </div>
                </div>

                {/* App Store */}
                <div className="flex gap-2">
                    <img src={playStore} alt="Google Play" className="h-8" />
                    <img src={appStore} alt="App Store" className="h-8" />
                </div>
            </div>
        </div>
    );
};
