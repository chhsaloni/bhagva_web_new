// components/TodaysPooja/TodaysPoojaSection.tsx
import CountdownTimer from './CountdownTimer';
import { SaffronButton } from 'src/components/common/Button';

const TodaysPoojaSection = () => (
    <section className="my-5 px-4 sm:px-4 md:px-4 lg:px-0">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-black mb-3">
            Today's Pooja
        </h2>
        <h3 className="font-bold mb-2">Rudrabhishek Pooja</h3>
        <p className="text-sm text-gray-700 mb-4">
            Join us for the daily pooja at 7:00 AM. Experience the divine energy and blessings. Today's pooja is the 'Morning Prayer', a ritual to start the day with positive energy and gratitude. It's a time to reflect on the day ahead and seek blessings for success and well-being. Join us for the daily pooja at 7:00 AM. Experience the divine energy and blessings. Today's pooja is the 'Morning Prayer', a ritual to start the day with positive energy and gratitude.
        </p>
        <CountdownTimer targetTime="07:00:00" />
        <SaffronButton className="w-full sm:w-64 h-10 mt-4">
            Book Pooja
        </SaffronButton>
    </section>
);

export default TodaysPoojaSection;
