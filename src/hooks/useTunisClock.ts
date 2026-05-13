import { useEffect, useState } from 'react';

export function useTunisClock() {
  const [time, setTime] = useState(() => formatTunis());
  useEffect(() => {
    const id = setInterval(() => setTime(formatTunis()), 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function formatTunis() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Tunis',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }
}
