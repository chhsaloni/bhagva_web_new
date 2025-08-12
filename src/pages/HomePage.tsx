import { HeroCarousel } from '../components/ui/carousal/HeroCarousel';
import ServicesSection from '../components/ui/services/ServiceSection';
import TodaysPoojaSection from '../components/ui/PoojaSection/TodaysPoojaSection';
import SocialFeed from '../components/ui/SocialMediaFeed/SocialFeed';
import JaapSection from '../components/ui/jaap/JaapSection';
import BlogSpot from '../components/ui/Blog/BlogSpot';
import PurohitSection  from 'src/components/ui/PurohitSection/PurohitSection';
import { KundliSection } from 'src/components/ui/KundliSection/KundliSection';
import { OurStoreSection } from 'src/components/ui/OurStoreSection/OurStoreSection';
import { TestimonialSlider } from 'src/components/ui/TestimonialSlider/TestimonialSlider';
import { DownloadAppSection } from 'src/components/ui/DownloadAppSection/DownloadAppSection';
import { Footer } from 'src/components/ui/Footer/Footer';
import SearchLocation from 'src/components/ui/carousal/SearchLocation';

const HomePage = () => {
    return (
        <>
            <SearchLocation />
            <HeroCarousel />
            <div className="w-screen mt-4">
                <div className="flex flex-col lg:flex-row gap-6 md:px-10">
                    <div className="w-full lg:w-2/3 flex flex-col gap-6">
                        <ServicesSection />
                        <TodaysPoojaSection />
                        <PurohitSection />
                    </div>
                    <div className="hidden lg:block w-px mt-10 bg-[#FF9933]"></div>
                    <div className="w-full lg:w-1/3 flex flex-col gap-6 md:ml-6">
                        <SocialFeed />
                        <JaapSection />
                        <BlogSpot />
                    </div>
                </div>
                <KundliSection />
                <OurStoreSection />
                <TestimonialSlider />
                <DownloadAppSection />
                <Footer />
            </div>
        </>
    );
};

export default HomePage;
