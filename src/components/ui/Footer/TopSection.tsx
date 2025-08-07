export const TopSection = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 py-10 gap-8 border-b border-orange-100">
            <div className="block md:hidden space-y-4">
                <img src="/logo.svg" alt="Logo" className="h-8 mb-4" />

                <details className="border-b border-orange-200 py-2">
                    <summary className="text-primary font-bold text-sm cursor-pointer">Service</summary>
                    <ul className="mt-2 space-y-1 text-sm pl-2">
                        <li>Book Pooja</li>
                        <li>Live Darshan</li>
                        <li>Horoscope</li>
                        <li>Panchang</li>
                        <li>VR Darshan</li>
                    </ul>
                </details>

                <details className="border-b border-orange-200 py-2">
                    <summary className="text-primary font-bold text-sm cursor-pointer">Company</summary>
                    <ul className="mt-2 space-y-1 text-sm pl-2">
                        <li>About</li>
                        <li>Features</li>
                        <li>Our Team</li>
                        <li>Blogs</li>
                        <li>Contact Us</li>
                    </ul>
                </details>

                <details className="border-b border-orange-200 py-2">
                    <summary className="text-primary font-bold text-sm cursor-pointer">Privacy Policy</summary>
                    <ul className="mt-2 space-y-1 text-sm pl-2">
                        <li>Complaints</li>
                        <li>Refund Policy</li>
                        <li>Help Center</li>
                        <li>Franchise Registration</li>
                        <li>FAQ</li>
                    </ul>
                </details>

                <details className="border-b border-orange-200 py-2">
                    <summary className="text-primary font-bold text-sm cursor-pointer">Terms and Conditions</summary>
                    <ul className="mt-2 space-y-1 text-sm pl-2">
                        <li>License</li>
                        <li>DMCA Compliance</li>
                        <li>FSSAI License</li>
                        <li>Trade License</li>
                        <li>Downloads</li>
                    </ul>
                </details>
                <div className="mt-6 space-y-2">
                    <h3 className="text-primary font-semibold">Join a Newsletter</h3>
                    <div className="flex items-center border border-primary rounded-full px-2 py-1">
                        <input
                            type="email"
                            placeholder="Enter Your Email"
                            className="outline-none border-none w-full px-3 py-1 text-sm"
                        />
                        <button className="bg-primary text-white text-sm rounded-full px-4 py-1">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>
            <div className="hidden md:block">
                <div className="w-[37%] flex flex-row justify-between">
                    <h3 className="text-primary mb-4 inline-block text-xl font-bold leading-tight">Service</h3>
                    <h3 className="text-primary text-xl font-bold leading-tight mb-4 inline-block">Company</h3>
                </div>
                <div className="flex flex-row justify-between">
                    <div className="flex flex-row w-[60%] justify-between">
                        <div>
                            <ul className="space-y-2 text-sm">
                                <li>Book Pooja</li>
                                <li>Live Darshan</li>
                                <li>Horoscope</li>
                                <li>Panchang</li>
                                <li>VR Darshan</li>
                            </ul>
                        </div>

                        <div>
                            <ul className="space-y-2 text-sm">
                                <li>About</li>
                                <li>Features</li>
                                <li>Our Team</li>
                                <li>Blogs</li>
                                <li>Contact Us</li>
                            </ul>
                        </div>

                        <div>
                            <ul className="space-y-2 text-sm mt-8 md:mt-0">
                                <li>Complaints</li>
                                <li>Refund Policy</li>
                                <li>Help Center</li>
                                <li>Franchise Registration</li>
                                <li>FAQ</li>
                            </ul>
                        </div>

                        <div>
                            <ul className="space-y-2 text-sm mt-8 md:mt-0">
                                <li>License</li>
                                <li>DMCA Compliance</li>
                                <li>FSSAI License</li>
                                <li>Trade License</li>
                                <li>Downloads</li>
                            </ul>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-primary font-semibold mb-4">Join a Newsletter</h3>
                        <div className="flex items-center border border-primary rounded-full px-2 py-1">
                            <input type="email" placeholder="Enter Your Email" className="outline-none border-none w-full px-3 py-1 text-sm" />
                            <button className="bg-primary text-white text-sm rounded-full px-4 py-1">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};
