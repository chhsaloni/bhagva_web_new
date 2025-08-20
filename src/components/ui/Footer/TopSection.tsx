import { Link } from "react-router-dom";
import { SaffronButton } from "src/components/common/Button";
import BhagvaLogo from "../../../assets/BhagvaLogo.png";

export const TopSection = () => {
  return (
    <>
      <div className="hidden md:block mt-10">
        <hr className="border-primary/10 border mt-3 w-lvw px-0 " />
      </div>
      <div className="max-w-7xl mx-auto px-10 pt-5 gap-8">
        {/* Mobile */}
        <div className="block md:hidden space-y-4">
          <img src={BhagvaLogo} alt="Logo" className="h-8 mb-4 bg-gray-50" />

          <details className="border-b border-orange-200 py-2">
            <summary className="text-primary text-xs cursor-pointer">
              Service
            </summary>
            <ul className="mt-2 space-y-1 text-xs pl-2">
              <li>
                <Link
                  to="/book-puja"
                  className="hover:text-primary hover:underline"
                >
                  Book Pooja
                </Link>
              </li>
              <li>
                <Link
                  to="/live-darshan"
                  className="hover:text-primary hover:underline"
                >
                  Live Darshan
                </Link>
              </li>
              <li>
                <Link
                  to="/horoscope"
                  className="hover:text-primary hover:underline"
                >
                  Horoscope
                </Link>
              </li>
              <li>
                <Link
                  to="/panchang"
                  className="hover:text-primary hover:underline"
                >
                  Panchang
                </Link>
              </li>
              <li>
                <Link
                  to="/vr-darshan"
                  className="hover:text-primary hover:underline"
                >
                  VR Darshan
                </Link>
              </li>
            </ul>
          </details>

          <details className="border-b border-orange-200 py-2">
            <summary className="text-primary text-xs">Company</summary>
            <ul className="mt-2 space-y-1 text-xs pl-2">
              <li>
                <Link
                  to="/about"
                  className="hover:text-primary hover:underline"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/features"
                  className="hover:text-primary hover:underline"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-primary hover:underline">
                  Our Team
                </Link>
              </li>
              <li>
                <Link
                  to="/blogs"
                  className="hover:text-primary hover:underline"
                >
                  Blogs
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-primary hover:underline"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/register-pandit"
                  className="hover:text-primary hover:underline"
                >
                  Register as Pandit
                </Link>
              </li>
              <li>
                <Link
                  to="/franchise"
                  className="hover:text-primary hover:underline"
                >
                  Franchise Registration
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-primary hover:underline">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/help" className="hover:text-primary hover:underline">
                  Help Center
                </Link>
              </li>
            </ul>
          </details>

          {/* <details className="border-b border-orange-200 py-2">
            <summary className="text-primary text-xs cursor-pointer">
              Privacy Policy
            </summary>
            <ul className="mt-2 space-y-1 text-xs pl-2">
              <li>
                <Link
                  to="/complaints"
                  className="hover:text-primary hover:underline"
                >
                  Complaints
                </Link>
              </li>
              <li>
                <Link
                  to="/refund-policy"
                  className="hover:text-primary hover:underline"
                >
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/help" className="hover:text-primary hover:underline">
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  to="/franchise"
                  className="hover:text-primary hover:underline"
                >
                  Franchise Registration
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-primary hover:underline">
                  FAQ
                </Link>
              </li>
            </ul>
          </details> */}

          {/* <details className="border-b border-orange-200 py-2">
            <summary className="text-primary text-xs cursor-pointer">
              Terms and Conditions
            </summary>
            <ul className="mt-2 space-y-1 text-xs pl-2">
              <li>
                <Link
                  to="/license"
                  className="hover:text-primary hover:underline"
                >
                  License
                </Link>
              </li>
              <li>
                <Link to="/dmca" className="hover:text-primary hover:underline">
                  DMCA Compliance
                </Link>
              </li>
              <li>
                <Link
                  to="/fssai"
                  className="hover:text-primary hover:underline"
                >
                  FSSAI License
                </Link>
              </li>
              <li>
                <Link
                  to="/trade-license"
                  className="hover:text-primary hover:underline"
                >
                  Trade License
                </Link>
              </li>
              <li>
                <Link
                  to="/downloads"
                  className="hover:text-primary hover:underline"
                >
                  Downloads
                </Link>
              </li>
            </ul>
          </details> */}

          <div className="mt-6 space-y-2">
            <h3 className="text-primary">Join a Newsletter</h3>
            <div className="flex items-center border border-primary rounded-full px-2 py-1">
              <input
                type="email"
                placeholder="Enter Your Email"
                className="outline-none border-none w-full px-3 py-1 text-xs"
              />
              <SaffronButton className="bg-primary text-white text-xs rounded-full px-4 h-8 hover:bg-orange-600 hover:scale-105 transition">
                Subscribe
              </SaffronButton>
            </div>
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden md:block">
          <div className="w-[21%] flex flex-row justify-between mb-3">
            <h3 className="text-primary inline-block leading-tight">Service</h3>
            <h3 className="text-primary leading-tight inline-block">Company</h3>
          </div>

          <div className="flex flex-row justify-between">
            <div className="flex flex-row w-[58%] justify-between">
              <div>
                <ul className="space-y-3 text-xs">
                  <li>
                    <Link
                      to="/book-puja"
                      className="hover:text-primary hover:underline"
                    >
                      Book Pooja
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/live-darshan"
                      className="hover:text-primary hover:underline"
                    >
                      Live Darshan
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/horoscope"
                      className="hover:text-primary hover:underline"
                    >
                      Horoscope
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/panchang"
                      className="hover:text-primary hover:underline"
                    >
                      Panchang
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/vr-darshan"
                      className="hover:text-primary hover:underline"
                    >
                      VR Darshan
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <ul className="space-y-3 text-xs">
                  <li>
                    <Link
                      to="/about"
                      className="hover:text-primary hover:underline"
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/features"
                      className="hover:text-primary hover:underline"
                    >
                      Features
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/team"
                      className="hover:text-primary hover:underline"
                    >
                      Our Team
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/blogs"
                      className="hover:text-primary hover:underline"
                    >
                      Blogs
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className="hover:text-primary hover:underline"
                    >
                      Contact Us
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <ul className="space-y-3 text-xs mt-8 md:mt-0">
                  {/* <li>
                    <Link
                      to="/complaints"
                      className="hover:text-primary hover:underline"
                    >
                      Complaints
                    </Link>
                  </li> */}
                  {/* <li>
                    <Link
                      to="/refund-policy"
                      className="hover:text-primary hover:underline"
                    >
                      Refund Policy
                    </Link>
                  </li> */}
                  <li>
                    <Link
                      to="/register-pandit"
                      className="hover:text-primary hover:underline"
                    >
                      Register as Pandit
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/franchise"
                      className="hover:text-primary hover:underline"
                    >
                      Franchise Registration
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/faq"
                      className="hover:text-primary hover:underline"
                    >
                      FAQ
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/help"
                      className="hover:text-primary hover:underline"
                    >
                      Help Center
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <ul className="space-y-3 text-xs mt-8 md:mt-0">
                  {/* <li><Link to="/license" className="hover:text-primary hover:underline">License</Link></li>
                  <li><Link to="/dmca" className="hover:text-primary hover:underline">DMCA Compliance</Link></li>
                  <li><Link to="/fssai" className="hover:text-primary hover:underline">FSSAI License</Link></li>
                  <li><Link to="/trade-license" className="hover:text-primary hover:underline">Trade License</Link></li>
                  <li><Link to="/downloads" className="hover:text-primary hover:underline">Downloads</Link></li> */}
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-primary mb-4">Join a Newsletter</h3>
              <div className="flex items-center border border-primary rounded-full px-2 py-1">
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className="outline-none border-none w-full px-3 py-1 text-xs"
                />
                <SaffronButton className="bg-primary text-white text-xs rounded-full px-4 h-8 hover:bg-orange-600 hover:scale-105 transition">
                  Subscribe
                </SaffronButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
