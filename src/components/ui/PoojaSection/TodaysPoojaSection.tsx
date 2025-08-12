// components/TodaysPooja/TodaysPoojaSection.tsx
import CountdownTimer from './CountdownTimer';
import { SaffronButton } from 'src/components/common/Button';

const TodaysPoojaSection = () => {
    return (
        <section className="my-5 px-4 sm:px-4 md:px-4 lg:px-0 md:w-[42rem]">
            <h2 className="text-2xl text-black mb-3">
                Today's Pooja
            </h2>
            <h3 className=" mb-2 text-secondary">Rudrabhishek Pooja</h3>
            <p className="text-sm text-secondary mb-4 justify-evenly" >
                Our Ancient wisdom suggests starting the day with the sacred vibrations of the Rudrabhishek Pooja, performed daily at 7:00 AM.

                This powerful morning prayer invokes Lord Shiva’s blessings for peace, prosperity, and spiritual strength. <br />Join us in this divine ritual to start your day with gratitude, positive energy, and a renewed sense of purpose.
                Let the sacred chants and offerings wash away negativity and bring clarity for the day ahead.
            </p>
            <CountdownTimer targetTime="07:00:00" />
            <SaffronButton className=" w-full md:w-[13rem]  h-9 mt-4 ">
                Book Pooja
            </SaffronButton>
        </section>
    )
};

export default TodaysPoojaSection;
