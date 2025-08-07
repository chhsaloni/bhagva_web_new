// components/TodaysPooja/CountdownTimer.tsx
import { useEffect, useState } from 'react';

const CountdownTimer = ({ targetTime }: { targetTime: string }) => {
    const [time, setTime] = useState({ hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            const target = new Date();
            const [h, m, s] = targetTime.split(':').map(Number);
            target.setHours(h, m, s, 0);
            if (target < now) target.setDate(target.getDate() + 1);
            const diff = target.getTime() - now.getTime();

            setTime({
                hours: Math.floor(diff / (1000 * 60 * 60)),
                minutes: Math.floor((diff / (1000 * 60)) % 60),
                seconds: Math.floor((diff / 1000) % 60),
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [targetTime]);

    return (
        <div className="flex flex-row justify-evenly items-center text-primary h-36">
            <div className="flex flex-col items-center">
                <span className="text-5xl font-bold">{time.hours}</span>
                <div className="mt-2 text-sm">HOURS</div>
            </div>
            <div className="flex flex-col items-center">
                <span className="text-5xl font-bold">{time.minutes}</span>
                <div className="mt-2 text-sm">MINUTES</div>
            </div>
            <div className="flex flex-col items-center">
                <span className="text-5xl font-bold">{time.seconds}</span>
                <div className="mt-2 text-sm">SECONDS</div>
            </div>
        </div>

    );
};

export default CountdownTimer;
