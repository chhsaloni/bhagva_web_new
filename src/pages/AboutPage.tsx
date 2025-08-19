import React from 'react';

// interface GoalCircleProps {
//     image: string;
//     title: string;
//     position: string;
// }

// const GoalCircle: React.FC<GoalCircleProps> = ({ image, title, position }) => (
//     <div className={`absolute ${position} w-24 h-24 rounded-full overflow-hidden    `}>
//         <img src={image} alt={title} className="w-full h-full object-cover" />
//         <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-medium text-center text-secondary whitespace-nowrap">
//             {title}
//         </div>
//     </div>
// );

const About: React.FC = () => {
    return (
        <div className="min-h-screen  py-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-12">
                    <h1 className="text-5xl text-primary mb-2">
                        About Us
                    </h1>

                    <div className="border-l-4 border-primary pl-4 mt-8">
                        <p className="italic text-secondary text-base">
                            "At Bhagya, our vision is to create a world where the timeless values of Sanatan Dharma"
                        </p>
                    </div>
                </div>

                {/* Content Section */}
                <div className="mb-16 space-y-6">
                    <p className="text-secondary text-xs leading-relaxed text-justify ">
                        At Bhagya our vision is to create a world where the timeless values of Sanatan Dharma — truth, courage, service, and unity —
                        become guiding light for society. We aspire to preserve and promote our rich cultural heritage while making it relevant to the
                        modern era. Bhagya is not just about tradition; it is about building a stronger future rooted in integrity, devotion, and collective
                        strength.
                    </p>

                    <p className="text-secondary text-xs leading-relaxed text-justify">
                        Our mission extends beyond cultural obligations and cultural revival. We envision a global movement that inspires
                        individuals to live with purpose and pride. Our dream is to see Bhagya recognized as a symbol of harmony, resilience, and spiritual
                        awakening across the world — uniting generations under the banner of service and selflessness.
                    </p>

                    <p className="text-secondary text-xs leading-relaxed text-justify">
                        At Bhagya our vision is to create a world where the timeless values of Sanatan Dharma — truth, courage, service, and unity —
                        become guiding light for society. We aspire to preserve and promote our rich cultural heritage while making it relevant to the
                        modern era. Bhagya is not just about tradition; it is about building a stronger future rooted in integrity, devotion, and collective
                        strength.
                    </p>

                    <p className="text-secondary text-xs leading-relaxed text-justify">
                        Our mission extends beyond cultural obligations and cultural revival. We envision a global movement that inspires
                        individuals to live with purpose and pride. Our dream is to see Bhagya recognized as a symbol of harmony, resilience, and spiritual
                        awakening across the world — uniting generations under the banner of service and selflessness.
                    </p>
                </div>

                {/* Goals Section */}
                <div className="text-center">
                    <div className="text-4xl text-primary mb-12 text-left">Our Goals</div>

                    {/* Circular Goals Layout */}
                    <div className="relative w-96 h-96 mx-auto">
                        {/* Outer circle behind */}
                        <div className="absolute top-1/2 left-1/2 w-[24rem] h-[24rem] rounded-full border-4 border-primary/20 transform -translate-x-1/2 -translate-y-1/2 -z-10"></div>

                        {/* Top */}
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
                            <div className="w-20 h-20 rounded-full overflow-hidden   z-20 bg-white  ">
                                <img src="https://img.icons8.com/ios/96/000000/temple.png" alt="Top Goal" className="w-full h-full object-cover" />
                            </div>
                            <div className="text-xs font-semibold text-center mt-2">
                                Easy Access to Temple & God
                            </div>
                        </div>

                        {/* Bottom */}
                        <div className="absolute bottom-0 left-1/2  transform -translate-x-1/2 translate-y-1/2 flex flex-col items-center z-10">
                            <div className="w-20 h-20 rounded-full overflow-hidden   z-20 bg-white  ">
                                <img src="https://img.icons8.com/?size=100&id=KzOh8pyqpJAR&format=png&color=000000/96" alt="Bottom Goal" className="w-full h-full object-cover" />
                            </div>
                            <div className="text-xs font-semibold text-center mt-2">
                                Community & Growth
                            </div>
                        </div>

                        {/* Left */}
                        <div className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-1/2 flex flex-col items-center z-20">
                            <div className="w-20 h-20 rounded-full overflow-hidden   z-20 bg-white  ">
                                <img src="https://img.icons8.com/?size=100&id=E2LI0GQ7_ToC&format=png&color=000000" alt="Left Goal" className="w-full h-full object-cover" />
                            </div>
                            <div className="text-xs font-semibold text-center mt-2">
                                Empower the Youth
                            </div>
                        </div>

                        {/* Right */}
                        <div className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-1/2 flex flex-col items-center z-10">
                            <div className="w-20 h-20 rounded-full overflow-hidden     z-20 bg-white">
                                <img src="https://img.icons8.com/?size=100&id=GI26ZEXH9mHi&format=png&color=000000" alt="Right Goal" className="w-full h-full object-cover" />
                            </div>
                            <div className="text-xs font-semibold text-center mt-2">
                                Unite Communities
                            </div>
                        </div>

                        {/* Center */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
                            <div className="w-24 h-24 rounded-full flex items-center justify-center bg-orange-400  ">
                                <div className="text-white text-center text-xs font-semibold leading-tight">
                                    Preserve Culture & Heritage
                                </div>
                            </div>
                        </div>
                    </div>


                </div>
            </div>
        </div>
    );
};

export default About;