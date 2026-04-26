import { useState, useEffect } from 'react';

interface CountdownValue {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

export function useCountdown(targetDate: Date): CountdownValue {
  const [countdown, setCountdown] = useState<CountdownValue>({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  });

  const targetTime = targetDate.getTime();

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const diff = targetTime - now.getTime();

      if (diff <= 0) {
        setCountdown({ days: '00', hours: '00', minutes: '00', seconds: '00' });
        return;
      }

      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);

      setCountdown({
        days: String(days).padStart(2, '0'),
        hours: String(hours).padStart(2, '0'),
        minutes: String(minutes).padStart(2, '0'),
        seconds: String(seconds).padStart(2, '0'),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 100);

    return () => clearInterval(interval);
  }, [targetTime]);

  return countdown;
}
