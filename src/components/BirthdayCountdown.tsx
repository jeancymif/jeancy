import { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';

export default function BirthdayCountdown() {
  const calculateTimeLeft = () => {
    const now = new Date();
    let nextBirthday = new Date(now.getFullYear(), 4, 8);

    if (now.getTime() > nextBirthday.getTime() + 24 * 60 * 60 * 1000) {
      nextBirthday = new Date(now.getFullYear() + 1, 4, 8);
    }

    const isBirthday = now.getMonth() === 4 && now.getDate() === 8;
    const difference = nextBirthday.getTime() - now.getTime();

    let timeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };

    if (difference > 0 && !isBirthday) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return { timeLeft, isBirthday };
  };

  const [timeInfo, setTimeInfo] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeInfo(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const { timeLeft, isBirthday } = timeInfo;

  return (
    <div className="bg-[#141418] border border-white/10 rounded-2xl p-6">
      <div className="flex items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-2.5">
          <Calendar className="w-4 h-4 text-[#F97316]" />
          <h3 className="text-sm font-display font-bold text-[#F4F4F2]">Anniversaire du Studio</h3>
        </div>
        <span className="text-xs font-mono text-[#F4F4F2]/55 tabular-nums">08 Mai</span>
      </div>

      {isBirthday ? (
        <div className="py-3">
          <p className="text-lg font-display font-bold text-[#F4F4F2]">
            C'est mon anniversaire aujourd'hui !
          </p>
          <p className="text-sm text-[#F4F4F2]/65 mt-1">Merci de célébrer cette étape avec moi.</p>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-3">
          {[
            { value: timeLeft.days, label: 'Jours' },
            { value: timeLeft.hours, label: 'Heures' },
            { value: timeLeft.minutes, label: 'Min' },
            { value: timeLeft.seconds, label: 'Sec' },
          ].map((slot) => (
            <div
              key={slot.label}
              className="bg-[#0B0B0D] border border-white/10 rounded-xl py-3 px-2 text-center"
            >
              <div className="text-xl md:text-2xl font-mono font-semibold text-[#F4F4F2] tabular-nums">
                {String(slot.value).padStart(2, '0')}
              </div>
              <div className="text-[11px] text-[#F4F4F2]/50 mt-1">{slot.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
