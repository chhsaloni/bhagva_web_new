import { HeroCarousel } from '../components/ui/carousal/HeroCarousel';
import ServicesSection from '../components/ui/services/ServiceSection';
import TodaysPoojaSection from '../components/ui/PoojaSection/TodaysPoojaSection';
import SocialFeed from '../components/ui/SocialMediaFeed/SocialFeed';
import JaapSection from '../components/ui/jaap/JaapSection';
import BlogSpot from '../components/ui/Blog/BlogSpot';
import PurohitSection from 'src/components/ui/PurohitSection/PurohitSection';
import { KundliSection } from 'src/components/ui/KundliSection/KundliSection';
import { OurStoreSection } from 'src/components/ui/OurStoreSection/OurStoreSection';
import { TestimonialSlider } from 'src/components/ui/TestimonialSlider/TestimonialSlider';
import { DownloadAppSection } from 'src/components/ui/DownloadAppSection/DownloadAppSection';
import SearchLocation from 'src/components/ui/carousal/SearchLocation';
import AnimateOnScroll from 'src/components/common/AnimateOnScroll';

const HomePage = () => {
    return (
        <>
            <SearchLocation />
            <AnimateOnScroll direction="up">
                <HeroCarousel />
            </AnimateOnScroll>

            <div className="w-screen mt-4">
                <div className="flex flex-col lg:flex-row gap-6 md:px-10">
                    {/* LEFT COLUMN */}
                    <div className="w-full lg:basis-3/4 xl:basis-4/5 flex flex-col gap-6">
                        <AnimateOnScroll direction="left">
                            <ServicesSection />
                        </AnimateOnScroll>
                        <AnimateOnScroll direction="left" delay={0.2}>
                            <TodaysPoojaSection />
                        </AnimateOnScroll>
                        <AnimateOnScroll direction="left" delay={0.4}>
                            <PurohitSection />
                        </AnimateOnScroll>
                    </div>

                    {/* Divider */}
                    <div className="hidden lg:block w-px mt-10 bg-[#FF9933]"></div>

                    {/* RIGHT COLUMN */}
                    <div className="w-full lg:basis-1/4 xl:basis-1/5 flex flex-col gap-6 ">
                        <AnimateOnScroll direction="right">
                            <SocialFeed />
                        </AnimateOnScroll>
                        <AnimateOnScroll direction="right" delay={0.2}>
                            <JaapSection />
                        </AnimateOnScroll>
                        <AnimateOnScroll direction="right" delay={0.4}>
                            <BlogSpot />
                        </AnimateOnScroll>
                    </div>
                </div>

                {/* Remaining Sections */}
                <AnimateOnScroll direction="up">
                    <KundliSection />
                </AnimateOnScroll>
                <AnimateOnScroll direction="up" delay={0.2}>
                    <OurStoreSection />
                </AnimateOnScroll>
                <AnimateOnScroll direction="up" delay={0.4}>
                    <TestimonialSlider />
                </AnimateOnScroll>
                <AnimateOnScroll direction="up" delay={0.6}>
                    <DownloadAppSection />
                </AnimateOnScroll>
            </div>
        </>
    );
};

export default HomePage;
