import { FaFacebookF, FaTwitter, FaYoutube, FaLinkedinIn } from 'react-icons/fa';
import { MdEmail, MdLocationOn, MdPhone } from 'react-icons/md';
import playStore from '../../../assets/android.png';
import appStore from '../../../assets/iphone.png';
import BhagvaLogo from '../../../assets/BhagvaLogo.png';

export const BottomBar = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 py-6 text-sm text-primary">
            <div className="hidden md:block">
                <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 gap-6 border-b pb-4 border-orange-100">
                    <img src={BhagvaLogo} alt="BhagvaLogo" className="h-8" />
                    <div className="flex gap-4 items-center">
                        <a href="#" className="hover:underline">Privacy Policy</a>
                        <a href="#" className="hover:underline">Terms and Conditions</a>
                    </div>
                    <p>© 2025 Bhagva Ontech Pvt Ltd. All rights reserved.</p>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-center mt-4 text-sm gap-6">
                    <div className="flex space-x-4 text-primary">
                        <FaFacebookF />
                        <FaTwitter />
                        <FaYoutube />
                        <FaLinkedinIn />
                    </div>

                    <div className="flex items-center gap-2 text-center md:text-left">
                        <MdLocationOn className="text-primary" />
                        <span>
                            Unit No. 442-443, Tower B3, Spaze IT Park, Sector-49, Sohna Road,<br />
                            Gurgaon, Gurugram, Haryana, India, 122018.
                        </span>
                    </div>

                    <div className="flex gap-4 items-center">
                        <div className="flex items-center gap-1">
                            <MdEmail className="text-primary" /> info@bhagva.in
                        </div>
                        <div className="flex items-center gap-1">
                            <MdPhone className="text-primary" /> +91 9687877982
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <img src={playStore} alt="Google Play" className="h-8" />
                        <img src={appStore} alt="App Store" className="h-8" />
                    </div>
                </div>
            </div>
            <div className="block md:hidden space-y-4">
                <div className="flex items-start gap-2 text-sm">
                    <MdLocationOn className="w-5 h-5 mt-1 text-primary" />
                    <p className="leading-snug">
                        Unit No. 442-443, Tower B3, Spaze IT Park, Sector-49, Sohna Road, Gurgaon, Gurugram, Haryana, India, 122018.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <MdEmail className="w-5 h-5 text-primary" />
                    <a href="mailto:info@bhagva.in" className="text-sm">info@bhagva.in</a>
                </div>
                <div className="flex items-center gap-2">
                    <MdPhone className="w-5 h-5 text-primary" />
                    <a href="tel:+919687877982" className="text-sm">+91 9667877992</a>
                </div>
                <div>
                    <p className="text-sm font-semibold mb-2 text-primary">Follow us on</p>
                    <div className="flex gap-4 text-xl text-primary">
                        <FaFacebookF />
                        <FaTwitter />
                        <FaYoutube />
                        <FaLinkedinIn />
                    </div>
                </div>
                <div className="text-xs text-gray-600 pt-2">
                    © 2025 Bhagva Ontech Pvt Ltd. All rights reserved.
                </div>
            </div>
        </div>
    );
};
