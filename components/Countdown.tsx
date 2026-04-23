'use client';

import { useMemo } from 'react';
import { useCountdown } from '@/hooks/useCountdown';

export function Countdown() {
  const countdownDate = useMemo(() => new Date('2026-10-08T09:00:00'), []);
  const { days, hours, minutes, seconds } = useCountdown(countdownDate);

  return (
    <div className="countdown-bar">
      <span className="countdown-label">// Competition starts in</span>
      <div className="countdown-timer">
        <div className="cd-block">
          <span className="cd-num">{days}</span>
          <span className="cd-lbl">Days</span>
        </div>
        <div className="cd-block">
          <span className="cd-num">{hours}</span>
          <span className="cd-lbl">Hours</span>
        </div>
        <div className="cd-block">
          <span className="cd-num">{minutes}</span>
          <span className="cd-lbl">Mins</span>
        </div>
        <div className="cd-block">
          <span className="cd-num">{seconds}</span>
          <span className="cd-lbl">Secs</span>
        </div>
      </div>
    </div>
  );
}
